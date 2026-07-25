import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import * as Huge from "@hugeicons/core-free-icons"

export interface IconProps extends Omit<React.ComponentProps<"svg">, 'children'> {
  className?: string
  size?: number | string
  strokeWidth?: number | string
}

const createIcon = (icon: any, displayName: string) => {
  const IconComponent = React.forwardRef<SVGSVGElement, IconProps>(
    ({ className, size = 20, strokeWidth = 1.5, ...props }, ref) => {
      const parsedStrokeWidth = typeof strokeWidth === "string" ? parseFloat(strokeWidth) : strokeWidth
      const parsedSize = typeof size === "string" ? parseInt(size, 10) : size
      return (
        <HugeiconsIcon
          ref={ref as any}
          icon={icon}
          size={isNaN(parsedSize as any) ? 20 : (parsedSize as number)}
          strokeWidth={isNaN(parsedStrokeWidth as any) ? 1.5 : (parsedStrokeWidth as number)}
          className={className}
          {...(props as any)}
        />
      )
    }
  )
  IconComponent.displayName = displayName
  return IconComponent
}

// Map Lucide icons names to Hugeicons equivalents
export const LayoutDashboard = createIcon(Huge.DashboardSquare01Icon, "LayoutDashboard")
export const Users = createIcon(Huge.UserGroupIcon, "Users")
export const UserCheck = createIcon(Huge.UserCheck01Icon, "UserCheck")
export const CreditCard = createIcon(Huge.CreditCardIcon, "CreditCard")
export const BarChart3 = createIcon(Huge.BarChartIcon, "BarChart3")
export const Stethoscope = createIcon(Huge.StethoscopeIcon, "Stethoscope")
export const FlaskConical = createIcon(Huge.FlaskConical, "FlaskConical")
export const Package = createIcon(Huge.PackageIcon, "Package")
export const ClipboardList = createIcon(Huge.ClipboardIcon, "ClipboardList")
export const FileText = createIcon(Huge.Note02Icon, "FileText")
export const Receipt = createIcon(Huge.ReceiptTextIcon, "Receipt")
export const CalendarCheck = createIcon(Huge.CalendarCheck, "CalendarCheck")
export const UserCircle = createIcon(Huge.UserCircleIcon, "UserCircle")
export const ChevronDown = createIcon(Huge.ArrowDown01Icon, "ChevronDown")
export const List = createIcon(Huge.Sorting01Icon, "List")
export const Contact = createIcon(Huge.ContactIcon, "Contact")
export const Heart = createIcon(Huge.FavouriteIcon, "Heart")
export const Building2 = createIcon(Huge.Building03Icon, "Building2")
export const ArrowLeft = createIcon(Huge.ArrowLeft02Icon, "ArrowLeft")
export const Save = createIcon(Huge.FloppyDiskIcon, "Save")
export const X = createIcon(Huge.Cancel01Icon, "X")
export const KeyRound = createIcon(Huge.Key01Icon, "KeyRound")
export const Copy = createIcon(Huge.CopyIcon, "Copy")
export const Check = createIcon(Huge.Tick01Icon, "Check")
export const Mail = createIcon(Huge.MailIcon, "Mail")
export const Link2 = createIcon(Huge.Link02Icon, "Link2")
export const UserPlus = createIcon(Huge.UserAdd01Icon, "UserPlus")
export const Pencil = createIcon(Huge.PencilEdit01Icon, "Pencil")
export const Phone = createIcon(Huge.TelephoneIcon, "Phone")
export const MapPin = createIcon(Huge.Location01Icon, "MapPin")
export const Hash = createIcon(Huge.HashtagIcon, "Hash")
export const IndianRupee = createIcon(Huge.IndianRupee, "IndianRupee")
export const User = createIcon(Huge.UserIcon, "User")
export const RefreshCw = createIcon(Huge.CleanIcon, "RefreshCw")
export const Eye = createIcon(Huge.EyeIcon, "Eye")
export const Plus = createIcon(Huge.PlusSignIcon, "Plus")
export const Trash2 = createIcon(Huge.Delete02Icon, "Trash2")
export const ExternalLink = createIcon(Huge.ArrowUpRightIcon, "ExternalLink")
export const ShieldAlert = createIcon(Huge.AlertSquareIcon, "ShieldAlert")
export const ShieldCheck = createIcon(Huge.ShieldCheck, "ShieldCheck")
export const Droplets = createIcon(Huge.DropletIcon, "Droplets")
export const Calendar = createIcon(Huge.Calendar01Icon, "Calendar")
export const ChevronRight = createIcon(Huge.ArrowRight02Icon, "ChevronRight")
export const ChevronLeft = createIcon(Huge.ArrowLeft02Icon, "ChevronLeft")
export const ChevronsLeft = createIcon(Huge.ChevronsLeft, "ChevronsLeft")
export const ChevronsRight = createIcon(Huge.ChevronsRight, "ChevronsRight")
export const Search = createIcon(Huge.Search01Icon, "Search")
export const Bell = createIcon(Huge.Notification03Icon, "Bell")
export const Settings = createIcon(Huge.Settings02Icon, "Settings")
export const Globe = createIcon(Huge.InternetIcon, "Globe")
export const CheckCircle2 = createIcon(Huge.CheckCircle, "CheckCircle2")
export const TrendingUp = createIcon(Huge.TrendingUp, "TrendingUp")
export const Layers = createIcon(Huge.Layers01Icon, "Layers")
export const Compass = createIcon(Huge.CompassIcon, "Compass")
export const MessageSquare = createIcon(Huge.Message01Icon, "MessageSquare")
export const ListTodo = createIcon(Huge.CheckListIcon, "ListTodo")
export const ArrowRight = createIcon(Huge.ArrowRight02Icon, "ArrowRight")
export const Menu = createIcon(Huge.Sorting01Icon, "Menu")
export const Lock = createIcon(Huge.Key01Icon, "Lock")
export const Activity = createIcon(Huge.TrendingUp, "Activity")
export const ArrowUpDown = createIcon(Huge.ArrowUpDown, "ArrowUpDown")
export const ArrowUp = createIcon(Huge.ArrowUpIcon, "ArrowUp")
export const ArrowDown = createIcon(Huge.ArrowDownIcon, "ArrowDown")
export const SlidersHorizontal = createIcon(Huge.SlidersHorizontalIcon, "SlidersHorizontal")
export const XIcon = createIcon(Huge.Cancel01Icon, "XIcon")
export const MinusIcon = createIcon(Huge.Minus, "MinusIcon")
export const MoreHorizontal = createIcon(Huge.MoreHorizontalIcon, "MoreHorizontal")
export const ChevronUp = createIcon(Huge.ArrowUp01Icon, "ChevronUp")
export const PanelLeftIcon = createIcon(Huge.PanelLeftIcon, "PanelLeftIcon")
export const CircleCheckIcon = createIcon(Huge.CheckCircle, "CircleCheckIcon")
export const InfoIcon = createIcon(Huge.InformationCircleIcon, "InfoIcon")
export const TriangleAlertIcon = createIcon(Huge.AlertTriangle, "TriangleAlertIcon")
export const OctagonXIcon = createIcon(Huge.CancelCircleIcon, "OctagonXIcon")
export const Loader2Icon = createIcon(Huge.Loading03Icon, "Loader2Icon")
export const LogOut = createIcon(Huge.LogOut, "LogOut")
export const Sun = createIcon(Huge.Sun, "Sun")
export const Moon = createIcon(Huge.Moon, "Moon")
export const PanelLeft = createIcon(Huge.PanelLeftIcon, "PanelLeft")
export const ShoppingCart = createIcon(Huge.ShoppingCart01Icon, "ShoppingCart")
export const Clinic = createIcon(Huge.ClinicIcon, "Clinic")
export const MedicineIcon = createIcon(Huge.Medicine01Icon, "MedicineIcon")
