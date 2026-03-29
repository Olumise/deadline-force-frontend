'use client'

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const [showPassword, setShowPassword] = useState(false);
	return (
		<div
			className={cn("flex flex-col gap-6", className)}
			{...props}>
			<Card>
				<CardHeader className="flex flex-col gap-1 w-full items-center">
					<CardTitle className="text-xl">Login to your account</CardTitle>
					<CardDescription>
						Enter your email below to login to view your Organization
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="email">Email</FieldLabel>
								<Input
									id="email"
									type="email"
									placeholder="m@example.com"
									required
								/>
							</Field>
							<Field>
								<div className="flex items-center">
									<FieldLabel htmlFor="password">Password</FieldLabel>
									<a
										href="#"
										className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
										Forgot your password?
									</a>
								</div>
								<div className="relative flex rounded-lg border border-inpu">
									<Input
										className=" border-0 rounded-0"
										id="password"
										type={showPassword ? "text" : "password"}
										required
									/>
									<div className="flex items-center pr-1">
                    {showPassword ? (
                       <EyeOff size={16} onClick={()=> setShowPassword(!showPassword)} className="cursor-pointer"/>
                      
                    ) : (
                     <Eye size={16} onClick={()=> setShowPassword(!showPassword)} className="cursor-pointer"/>
                    )}
									
									</div>
								</div>
							</Field>
							<Field>
								<Button type="submit">Login</Button>
								{/* <Button variant="outline" type="button">
                  Login with Google
                </Button> */}
								<FieldDescription className="text-center">
									Don&apos;t have an account? <a href="#">Sign up</a>
								</FieldDescription>
							</Field>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
