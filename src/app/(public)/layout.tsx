export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="page-shell">
			<header className="header">
				<p className="brand">Evergreen Diagnostic</p>
			</header>
			<main>{children}</main>
		</div>
	);
}
