import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>
                <div className="border-b">
                <DashboardNavbar/>
                </div>
				<main className="px-4 py-3"> {children}</main>
			</body>
		</html>
	);
}
