'use client'
import React from "react";
import { usePathname } from 'next/navigation';
interface Link {
	name: string;
	href: string;
}
const Links: Link[] = [
	{
		name: "Home",
		href: "/dashboard",
	},
	{
		name: "Team",
		href: "/dashboard/team",
	},
	{
		name: "Tasks",
		href: "/dashboard/tasks",
	},
	{
		name: "Profile",
		href: "/dashboard/profile",
	},
];


const DashboardNavbar = () => {
 const pathSelected = (path: string) => {
    const currentPath = usePathname();
    return currentPath === path
}
	return (
		<div className="w-full py-3 px-4 flex items-center justify-between">
			<div className="flex items-center gap-0">
				<h1 className="font-semibold text-lg">Deadline</h1>
				<h1 className="font-semibold text-gray-400">Force</h1>
			</div>

			<div className="flex items-center gap-2">
				{Links.map((link) => (

					<a
                    className={`text-sm text-gray-500 cursor-pointer hover:underline hover:underline-offset-4 hover:text-primary ` + (pathSelected(link.href) ? 'underline underline-offset-4 text-primary' : '')}
						key={link.name}
						href={link.href}>
						{link.name}
					</a>
                   
				))}
                
			</div>
		</div>
	);
};

export default DashboardNavbar;
