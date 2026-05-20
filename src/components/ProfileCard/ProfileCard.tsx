import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ProfileCardProps {
    name: string;
    email: string;
    phone: string;
    gender: string
    avatar?: string;
    initials?: string;
}

export function ProfileCard({
    name,
    email,
    phone,
    gender,
    avatar,
    initials = "SA",
}: ProfileCardProps) {
    return (
        <Card className="w-full h-fit py-8 bg-card max-w-sm text-foreground mt-16 border-slate-700">
            <CardHeader className="space-y-4 pb-2">
                <div className="flex justify-between  items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={avatar} alt={name} />
                        <AvatarFallback className="bg-sidebar-accent text-white  text-lg font-semibold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h2 className="text-2xl font-semibold ">{name}</h2>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{email}</p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-6">
                <div>
                    <h3 className="text-xl font-semibold  mb-4">
                        Personal Info
                    </h3>
                    <div className="space-y-3 mx-4">
                        <div className="flex justify-between items-start gap-4 ">
                            <span className="text-slate-700 dark:text-slate-300">Name :</span>
                            <span className=" font-medium text-right">{name}</span>
                        </div>
                        <div className="flex justify-between items-start gap-4">
                            <span className="text-slate-700 dark:text-slate-300">Email :</span>
                            <span className=" font-medium text-right">{email}</span>
                        </div>
                        <div className="flex justify-between items-start gap-4">
                            <span className="text-slate-700 dark:text-slate-300">Phone :</span>
                            <span className=" font-medium text-right">{phone}</span>
                        </div>
                        <div className="flex justify-between items-start gap-4">
                            <span className="text-slate-700 dark:text-slate-300">Gender :</span>
                            <span className=" font-medium text-right">{gender}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}