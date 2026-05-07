import { AtSignIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAppContext } from "../context/AppContext"
import { Toaster } from "react-hot-toast";

const Login = () => {
    const [state, setState] = useState<'login' | 'signup'>('login')
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const navigate = useNavigate()
    const { login, signup, user } = useAppContext()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // ✅ Basic validation
        if (!email || !password || (state === "signup" && !username)) {
            alert("Please fill all fields")
            return
        }

        try {
            setIsSubmitting(true)

            if (state === "login") {
                await login({ email, password })
            } else {
                await signup({ username, email, password })
            }

            // ✅ Reset fields after success
            setEmail('')
            setPassword('')
            setUsername('')
        } catch (error) {
            console.error(error)
        } finally {
            setIsSubmitting(false)
        }
    }

    useEffect(() => {
        if (user) {
            navigate('/')
        }
    }, [user, navigate])

    return (
        <>
        <Toaster />
        <main className="login-page-container">
            <form onSubmit={handleSubmit} className="login-form">

                <h2 className="text-3xl font-medium text-gray-900 dark:text-white">
                    {state === 'login' ? "Sign In" : "Sign Up"}
                </h2>

                <p className="mt-2 text-sm text-gray-500/90 dark:text-gray-400">
                    {state === 'login'
                        ? 'Please enter email and password to access'
                        : 'Please enter your details to create an account.'}
                </p>

                {/* Username */}
                {state === 'signup' && (
                    <div className="mt-4">
                        <label className="text-sm">Username</label>
                        <div className="relative mt-2">
                            <AtSignIcon className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                value={username}
                                type="text"
                                placeholder="Enter a username"
                                className="login-input pl-10"
                            />
                        </div>
                    </div>
                )}

                {/* Email */}
                <div className="mt-4">
                    <label className="text-sm">Email</label>
                    <div className="relative mt-2">
                        <MailIcon className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            placeholder="Enter your email"
                            className="login-input pl-10"
                        />
                    </div>
                </div>

                {/* Password */}
                <div className="mt-4">
                    <label className="text-sm">Password</label>
                    <div className="relative mt-2">
                        <LockIcon className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter password"
                            className="login-input pl-10 pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((p) => !p)}
                            className="absolute right-3 top-2 text-gray-400"
                        >
                            {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                        </button>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="login-button"
                >
                    {isSubmitting
                        ? state === "login"
                            ? "Signing in..."
                            : "Signing up..."
                        : state === "login"
                            ? "Login"
                            : "Sign up"}
                </button>

                {/* Toggle */}
                {state === 'login' ? (
                    <p className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
                        Don't have an account?
                        <button
                            type="button"
                            onClick={() => setState('signup')}
                            className="ml-1 cursor-pointer text-green-600 hover:underline"
                        >
                            Sign up
                        </button>
                    </p>
                ) : (
                    <p className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
                        Already have an account?
                        <button
                            type="button"
                            onClick={() => setState('login')}
                            className="ml-1 cursor-pointer text-green-600 hover:underline"
                        >
                            Login
                        </button>
                    </p>
                )}

            </form>
        </main>
    </>
    )
}

export default Login