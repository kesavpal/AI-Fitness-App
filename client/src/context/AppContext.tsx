import {
    initialState,
    type FoodEntry,
    type ActivityEntry,
    type Credentials
} from "../types";

import mockApi from "../assets/mockApi";

import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AppContext = createContext(initialState);

export const AppProvider = ({
    children
}: {
    children: React.ReactNode
}) => {

    const navigate = useNavigate();

    const [user, setUser] = useState<any>(null);

    const [isUserFetched, setIsUserFetched] =
        useState(
            localStorage.getItem('token')
                ? false
                : true
        );

    const [
        onboardingCompleted,
        setOnboardingCompleted
    ] = useState(false);

    const [
        allFoodLogs,
        setAllFoodLogs
    ] = useState<FoodEntry[]>([]);

    const [
        allActivityLogs,
        setAllActivityLogs
    ] = useState<ActivityEntry[]>([]);

    const signup = async (
        credentials: Credentials
    ) => {

        try {

            const { data } =
                await mockApi.auth.register(
                    credentials
                );

            setUser({
                ...data.user,
                token: data.jwt
            });

            if (
                data?.user?.age &&
                data?.user?.weight &&
                data?.user?.goal
            ) {
                setOnboardingCompleted(true);
            }

            localStorage.setItem(
                'token',
                data.jwt
            );

            toast.success(
                "Signup successful"
            );

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message
            );
        }
    };

    const login = async (
        credentials: Credentials
    ) => {

        try {

            const { data } =
                await mockApi.auth.login({
                    identifier:
                        credentials.email,
                    password:
                        credentials.password
                });

            setUser({
                ...data.user,
                token: data.jwt
            });

            if (
                data?.user?.age &&
                data?.user?.weight &&
                data?.user?.goal
            ) {
                setOnboardingCompleted(true);
            }

            localStorage.setItem(
                'token',
                data.jwt
            );

            toast.success(
                "Login successful"
            );

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message
            );
        }
    };

    const fetchUser = async () => {

        try {

            const { data } =
                await mockApi.user.me();

            setUser(data);

            if (
                data?.age &&
                data?.weight &&
                data?.goal
            ) {
                setOnboardingCompleted(true);
            }

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message
            );
        }

        setIsUserFetched(true);
    };

    const fetchFoodLogs = async () => {

        try {

            const { data } =
                await mockApi.foodLogs.list();

            setAllFoodLogs(data);

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message
            );
        }
    };

    const fetchActivityLogs = async () => {

        try {

            const { data } =
                await mockApi.activityLogs.list();

            setAllActivityLogs(data);

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message
            );
        }
    };

    const logout = () => {

        localStorage.removeItem('token');

        setUser(null);

        setOnboardingCompleted(false);

        navigate('/');
    };

    useEffect(() => {

        const token =
            localStorage.getItem('token');

        if (token) {

            (async () => {

                await fetchUser();

                await fetchFoodLogs();

                await fetchActivityLogs();

            })();
        }

    }, []);

    const value = {
        user,
        setUser,

        isUserFetched,

        fetchUser,

        signup,
        login,
        logout,

        onboardingCompleted,
        setOnboardingCompleted,

        allFoodLogs,
        setAllFoodLogs,

        allActivityLogs,
        setAllActivityLogs
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () =>
    useContext(AppContext);