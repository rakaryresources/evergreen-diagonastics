import { createClient as createSupabaseAdmin } from "@supabase/supabase-js"
import crypto from "crypto"

function derivedEmail(phone: string) {
  return `phone+${phone.replace(/\D/g, "")}@evergreen.local`
}

function generateSystemPassword() {
  return crypto.randomBytes(32).toString("hex")
}

export async function ensurePhoneAuthUser({
  phone,
  role,
  profileId,
  existingUserId,
}: {
  phone: string
  role: "patient" | "business"
  profileId: string
  existingUserId?: string | null
}) {
  const supabaseAdmin = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

  const email = derivedEmail(phone)
  const password = generateSystemPassword()

  let authUserId: string

  if (existingUserId) {
    const { data: userData, error: getError } =
      await supabaseAdmin.auth.admin.getUserById(existingUserId)

    if (getError || !userData.user) {
      const { data: createData, error: createError } =
        await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          phone,
          phone_confirm: true,
          email_confirm: true,
          app_metadata: {
            role,
            profileId,
            authMethod: "PHONE_OTP",
          },
        })

      if (createError || !createData.user) {
        throw new Error(createError?.message ?? "Failed to create auth user")
      }

      authUserId = createData.user.id
    } else {
      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
        existingUserId,
        {
          email,
          password,
          phone,
          phone_confirm: true,
          email_confirm: true,
          app_metadata: {
            role,
            profileId,
            authMethod: "PHONE_OTP",
          },
        },
      )

      if (updateError) {
        throw new Error(updateError.message)
      }

      authUserId = existingUserId
    }
  } else {
    const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers()
    const byPhone = existingUsers?.users?.find(
      (u) => u.phone === phone || u.email === email,
    )

    if (byPhone) {
      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
        byPhone.id,
        {
          email,
          password,
          phone,
          phone_confirm: true,
          email_confirm: true,
          app_metadata: {
            role,
            profileId,
            authMethod: "PHONE_OTP",
          },
        },
      )

      if (updateError) {
        throw new Error(updateError.message)
      }

      authUserId = byPhone.id
    } else {
      const { data: createData, error: createError } =
        await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          phone,
          phone_confirm: true,
          email_confirm: true,
          app_metadata: {
            role,
            profileId,
            authMethod: "PHONE_OTP",
          },
        })

      if (createError || !createData.user) {
        throw new Error(createError?.message ?? "Failed to create auth user")
      }

      authUserId = createData.user.id
    }
  }

  return { authUserId, email, password }
}

export async function createSupabaseSessionTokens({
  email,
  password,
}: {
  email: string
  password: string
}) {
  const supabase = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.session) {
    throw new Error(error?.message ?? "Failed to establish session")
  }

  return {
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
    expiresIn: data.session.expires_in,
  }
}
