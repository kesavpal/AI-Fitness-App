import { useAppContext } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import type { ProfileFormData } from "../types";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";

import api from "../assets/mockApi";

import {
    User,
    Calendar,
    Scale,
    Target,
    MoonIcon,
    SunIcon
} from "lucide-react";

import { toast } from "react-hot-toast";
import {
    goalOptions,
    goalLabels
} from "../assets/assets";

const Profile = () => {

    const {
        user,
        fetchUser,
        allFoodLogs,
        allActivityLogs,
        logout
    } = useAppContext();

    const { theme, toggleTheme } = useTheme();

    const [isEditing, setIsEditing] =
        useState(false);

    const [formData, setFormData] =
        useState<ProfileFormData>({
            age: 0,
            weight: 0,
            height: 0,
            goal: "maintain",
            dailyCalorieIntake: 2000,
            dailyCalorieBurn: 400,
        });

    const fetchUserData = () => {

        if (user) {

            setFormData({
                age: user.age || 0,
                height: user.height || 0,
                weight: user.weight || 0,
                goal: user.goal || "maintain",
                dailyCalorieIntake:
                    user.dailyCalorieIntake || 2000,
                dailyCalorieBurn:
                    user.dailyCalorieBurn || 400,
            });

        }
    };

    useEffect(() => {
        fetchUserData();
    }, [user]);

    const handleSave = async () => {

        try {

            await api.user.update(
                String(user?.id),
                formData
            );

            await fetchUser();

            toast.success(
                'Profile updated successfully'
            );

        } catch (error: any) {

            console.log(error);

            toast.error(
                error?.message ||
                "Failed to update profile"
            );
        }

        setIsEditing(false);
    };

    const getStats = () => {

        const totalFoodEntries =
            allFoodLogs?.length || 0;

        const totalActivities =
            allActivityLogs?.length || 0;

        return {
            totalFoodEntries,
            totalActivities
        };
    };

    const stats = getStats();

    if (!user) return null;

    return (

        <div className="page-container">

            {/* Header */}
            <div className="page-header">

                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                    Profile
                </h1>

                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    Manage your settings
                </p>

            </div>

            <div className="profile-content">

                <Card>

                    {/* Top */}
                    <div className="flex items-center gap-4 mb-6">

                        <div className="size-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                            <User className="size-6 text-white" />
                        </div>

                        <div>

                            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                                Your Profile
                            </h2>

                            <p className="text-slate-500 dark:text-slate-400 text-xs">
                                Member since{" "}
                                {new Date(
                                    user?.createdAt || ""
                                ).toLocaleDateString()}
                            </p>

                        </div>

                    </div>

                    {/* EDIT MODE */}
                    {isEditing ? (

                        <div className="space-y-4">

                            <Input
                                label="Age"
                                type="number"
                                value={formData.age}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        age: Number(v)
                                    })
                                }
                                min={13}
                                max={120}
                            />

                            <Input
                                label="Weight (kg)"
                                type="number"
                                value={formData.weight}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        weight: Number(v)
                                    })
                                }
                                min={20}
                                max={300}
                            />

                            <Input
                                label="Height (cm)"
                                type="number"
                                value={formData.height}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        height: Number(v)
                                    })
                                }
                                min={100}
                                max={250}
                            />

                            <Select
                                label="Fitness Goal"
                                value={formData.goal}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        goal: v as
                                            | "lose"
                                            | "maintain"
                                            | "gain",
                                    })
                                }
                                options={goalOptions}
                            />

                            <div className="flex gap-3 pt-2">

                                <Button
                                    variant="secondary"
                                    className="flex-1"
                                    onClick={() => {

                                        setIsEditing(false);

                                        fetchUserData();

                                    }}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    onClick={handleSave}
                                    className="flex-1"
                                >
                                    Save Changes
                                </Button>

                            </div>

                        </div>

                    ) : (

                        <>

                            {/* VIEW MODE */}
                            <div className="space-y-4">

                                {/* Age */}
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">

                                    <Calendar className="text-blue-500" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Age
                                        </p>

                                        <p className="font-semibold">
                                            {user.age} years
                                        </p>

                                    </div>

                                </div>

                                {/* Weight */}
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">

                                    <Scale className="text-purple-500" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Weight
                                        </p>

                                        <p className="font-semibold">
                                            {user.weight} kg
                                        </p>

                                    </div>

                                </div>

                                {/* Height */}
                                {user.height !== 0 && (

                                    <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">

                                        <User className="text-green-500" />

                                        <div>

                                            <p className="text-sm text-slate-500">
                                                Height
                                            </p>

                                            <p className="font-semibold">
                                                {user.height} cm
                                            </p>

                                        </div>

                                    </div>

                                )}

                                {/* Goal */}
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">

                                    <Target className="text-orange-500" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Goal
                                        </p>

                                        <p className="font-semibold">
                                            {
                                                goalLabels?.[
                                                user?.goal || "gain"
                                                ]
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                            <Button
                                variant="secondary"
                                onClick={() =>
                                    setIsEditing(true)
                                }
                                className="w-full mt-4"
                            >
                                Edit Profile
                            </Button>

                        </>

                    )}

                </Card>

                {/* right col */}
                <div className="space-y-4">

                    {/* stats card */}
                    <Card>

                        <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
                            Your Stats
                        </h3>

                        <div className="grid grid-cols-2 gap-4">

                            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl">

                                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                                    {stats.totalFoodEntries}
                                </p>

                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Food Entries
                                </p>

                            </div>

                            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl">

                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.totalActivities}
                                </p>

                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Activities
                                </p>

                            </div>

                        </div>

                    </Card>

                    {/* toggle theme button for phone */}
                    <div className="lg:hidden">

                        <button
                            onClick={toggleTheme}
                            className="flex items-center gap-3 px-4 py-2.5 w-full 
                            text-slate-500 dark:text-slate-400 hover:bg-slate-50 
                            dark:hover:bg-slate-800 hover:text-slate-700 
                            dark:hover:text-slate-200 rounded-lg transition-colors duration-200 cursor-pointer"
                        >

                            {theme === "light" ? (
                                <MoonIcon className="size-5" />
                            ) : (
                                <SunIcon className="size-5" />
                            )}

                            <span className="text-base">
                                {theme === "light"
                                    ? "Dark Mode"
                                    : "Light Mode"}
                            </span>

                        </button>

                    </div>

                    {/* Logout Button */}
                    <Button
                        variant="danger"
                        onClick={logout}
                    >
                        Logout
                    </Button>

                </div>

            </div>

        </div>
    );
};

export default Profile;