import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  PersonStanding,
  Scale3DIcon,
  User,
  Target,
} from "lucide-react";

import { toast } from "react-hot-toast";
import { useAppContext } from "../context/AppContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Slider from "../components/ui/Slider";
import { ageRanges, goalOptions } from "../assets/assets";

const Onboarding = () => {
  const [step, setStep] = useState(1);

  const { setOnboardingCompleted } = useAppContext();

  const [formData, setFormData] = useState<ProfileFormData>({
    age: 0,
    weight: 0,
    height: 0,
    goal: "maintain",
    dailyCalorieIntake: 2000,
    dailyCalorieBurn: 400,
  });

  const totalSteps = 3;

  const updateField = (
    field: keyof ProfileFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNext = async () => {

    if (step === 1) {
      if (
        !formData.age ||
        Number(formData.age) < 13 ||
        Number(formData.age) > 120
      ) {
        return toast.error("Age is required!");
      }
    }

    if (step === 2) {
      if (!formData.weight) {
        return toast.error("Weight is required!");
      }
    }

    if (step < totalSteps) {
      setStep(step + 1);
      return;
    }

    try {

      const userData = {
        ...formData,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "fitnessUser",
        JSON.stringify(userData)
      );

      toast.success("Profile updated successfully");

      setOnboardingCompleted(true);

    } catch (error: any) {

      toast.error(
        error.message || "Failed to save data"
      );

    }
  };

  return (
    <div className="onboarding-container">
      {/* Header */}
      <div className="p-6 pt-12 onboarding-wrapper">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
            <PersonStanding className="w-6 h-6 text-white" />
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            FitTrack
          </h1>
        </div>

        <p className="text-slate-500 dark:text-slate-400 mt-4">
          Let's personalize your experience
        </p>
      </div>

      {/* Progress */}
      <div className="px-6 mb-8 onboarding-wrapper">
        <div className="flex gap-2 max-w-2xl">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                s <= step
                  ? "bg-emerald-500"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-slate-400 mt-3">
          Step {step} of {totalSteps}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 onboarding-wrapper">

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center">
                <User className="size-6 text-emerald-600 dark:text-emerald-400" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  How old are you?
                </h2>

                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  This helps us calculate your needs
                </p>
              </div>
            </div>

            <Input
              label="Age"
              type="number"
              className="max-w-2xl"
              value={formData.age || ""}
              onChange={(v) => updateField("age", Number(v))}
              placeholder="Enter your age"
              min={13}
              max={120}
              required
            />
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6 onboarding-wrapper">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center">
                <Scale3DIcon className="size-6 text-emerald-600 dark:text-emerald-400" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Your Measurements
                </h2>

                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Help us track your progress
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 max-w-2xl">
              <Input
                label="Weight (kg)"
                type="number"
                value={formData.weight || ""}
                onChange={(v) =>
                  updateField("weight", Number(v))
                }
                placeholder="Enter your weight"
                min={20}
                max={300}
                required
              />

              <Input
                label="Height (cm) - Optional"
                type="number"
                value={formData.height || ""}
                onChange={(v) =>
                  updateField("height", Number(v))
                }
                placeholder="Enter your height"
                min={100}
                max={250}
              />
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-6 onboarding-wrapper">
            <div className="flex items-center gap-4 mb-8">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center">
                <Target className="size-6 text-emerald-600 dark:text-emerald-400" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  What's your goal?
                </h2>

                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  We'll tailor your experience
                </p>
              </div>
            </div>

            {/* Goal Options */}
            <div className="space-y-4 max-w-lg">
              {goalOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => {

                    const age = Number(formData.age);

                    const range =
                      ageRanges.find((r) => age <= r.max) ||
                      ageRanges[ageRanges.length - 1];

                    let intake = range.maintain;
                    let burn = range.burn;

                    if (option.value === "lose") {
                      intake -= 400;
                      burn += 100;
                    } else if (option.value === "gain") {
                      intake += 500;
                      burn -= 100;
                    }

                    setFormData({
                      ...formData,
                      goal: option.value as
                        | "lose"
                        | "maintain"
                        | "gain",
                      dailyCalorieIntake: intake,
                      dailyCalorieBurn: burn,
                    });

                  }}
                  className={`onboarding-option-btn ${
                    formData.goal === option.value
                      ? "ring-2 ring-emerald-500"
                      : ""
                  }`}
                >
                  <span className="text-base text-slate-700 dark:text-slate-200">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 my-6 max-w-lg" />

            {/* Sliders */}
            <div className="space-y-8 max-w-lg">

              <h3 className="text-md font-medium text-slate-800 dark:text-white">
                Daily Targets
              </h3>

              <Slider
                label="Daily Calorie Intake"
                min={1200}
                max={5000}
                step={50}
                value={formData.dailyCalorieIntake}
                onChange={(v) =>
                  updateField("dailyCalorieIntake", v)
                }
                unit="kcal"
                infoText="Calories you plan to consume daily."
              />

              <Slider
                label="Daily Calorie Burn"
                min={100}
                max={2000}
                step={50}
                value={formData.dailyCalorieBurn}
                onChange={(v) =>
                  updateField("dailyCalorieBurn", v)
                }
                unit="kcal"
                infoText="Calories to burn each day."
              />

            </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="p-6 pb-10 onboarding-wrapper">
        <div className="flex gap-3 lg:justify-end">

          {step > 1 && (
            <Button
              variant="secondary"
              onClick={() =>
                setStep(step > 1 ? step - 1 : 1)
              }
              className="max-lg:flex-1"
            >
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-5 h-5" />
                Back
              </span>
            </Button>
          )}

          <Button
            onClick={handleNext}
            className="max-lg:flex-1 lg:px-10"
          >
            <span className="flex items-center gap-2">

              {step === totalSteps
                ? "Get Started"
                : "Continue"}

              <ArrowRight className="w-5 h-5" />

            </span>
          </Button>

        </div>
      </div>
    </div>
  );
};

export default Onboarding;