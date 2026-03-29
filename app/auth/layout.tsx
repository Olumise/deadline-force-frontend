export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="h-full">
				<div className= " h-full w-full flex items-center justify-center p-4">
					<main className="w-[30rem]" >{children}</main>
				</div>
			</body>
		</html>
	);
}
