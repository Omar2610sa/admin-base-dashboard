import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

import pattern from "@/assets/patterns/386289221_1854faaa-ed45-4a79-a0a4-42e6d3d70c76.jpg"
import { Navigate, useNavigate } from "react-router-dom"
import { useState } from "react"


// Alerts
import { SuccessAlert } from "@/components/Alerts/SuccessAlert"
import { UnSuccessAlert } from "@/components/Alerts/UnSuccessAlert"


// Api
import api from "@/APis/Axios"

import logo from "@/assets/logoo.png"



export function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setLoading(true);

        try {
            const response = await api.post('/dashboard/admin/login', {
                email,
                password
            });

            const token = response.data.data.token;
            localStorage.setItem('token_bablyon', token);

            SuccessAlert("Signed in successfully");
            navigate('/');
        } catch (error) {
            console.error('Login error:', error);
            UnSuccessAlert({ title: 'Login failed' });

        } finally {
            setLoading(false);
        }
    };

    const token = localStorage.getItem("token_bablyon")

    if (token) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form onSubmit={handleSubmit} className="p-6 md:p-12">
                        <FieldGroup>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="text-4xl text-sidebar-accent font-bold">Welcome back</h1>
                                <p className="text-balance text-muted-foreground">
                                    Login to your Bablyon Dashboard
                                </p>
                            </div>
                            
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter Your Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="focus-visible:ring-sidebar-accent/60 p-3"
                                />
                            </Field>
                            
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="focus-visible:ring-sidebar-accent/60 p-3 pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </Field>
                            
                            <Field>
                                <Button
                                    disabled={loading}
                                    className="bg-sidebar-accent"
                                    type="submit"
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </Button>
                            </Field>

                        </FieldGroup>
                    </form>
                    
                    <div className="h-full bg-sidebar-accent relative hidden md:block">
                        <div className="flex justify-center items-center h-full">
                            <img src={logo} className="brightness-[100]" alt="logo" />
                            <img src={pattern} className="absolute left-0 w-full h-full object-cover opacity-20" alt="pattern" />
                        </div>
                    </div>
                </CardContent>
            </Card>

        </div>
    )
}