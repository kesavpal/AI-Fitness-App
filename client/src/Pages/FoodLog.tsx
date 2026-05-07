import React, { useEffect, useState, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import type { FoodEntry, FormData } from "../types";
import Card from "../components/ui/Card";
import {
  mealColors,
  mealIcons,
  mealTypeOptions,
  quickActivitiesFoodLog
} from "../assets/assets";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import {
  Loader2Icon,
  PlusIcon,
  SparklesIcon,
  Trash2Icon,
  UtensilsCrossedIcon
} from "lucide-react";
import Select from "../components/ui/Select";
import api from "../assets/mockApi";
import toast from "react-hot-toast";

const Foodlog = () => {

  const { allFoodLogs, setAllFoodLogs } = useAppContext();

  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    calories: 0,
    mealType: "",
  });

  const [loading, setLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const today = new Date().toISOString().split("T")[0];

  const loadEntries = () => {
    const todayEntries = allFoodLogs.filter(
      (e: FoodEntry) =>
        e.createdAt?.split("T")[0] === today
    );

    setEntries(todayEntries);
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.calories ||
      formData.calories <= 0 ||
      !formData.mealType
    ) {
      return toast.error("Please enter valid data");
    }

    try {

      const { data } =
        await api.foodLogs.create({
          data: formData
        });

      setAllFoodLogs((prev) => [
        ...prev,
        data
      ]);

      setFormData({
        name: "",
        calories: 0,
        mealType: ""
      });

      setShowForm(false);

      toast.success("Food added successfully");

    } catch (error: any) {

      console.log(error);

      toast.error(
        error?.response?.data?.error?.message ||
        error?.message
      );
    }
  };

  const handleDelete = async (
    documentId: string
  ) => {

    try {

      const confirmDelete = window.confirm(
        "Are you sure you want to delete this entry ?.."
      );

      if (!confirmDelete) return;

      await api.foodLogs.delete(documentId);

      setAllFoodLogs((prev) =>
        prev.filter(
          (e) =>
            e.documentId !== documentId
        )
      );

      toast.success("Food deleted");

    } catch (error: any) {

      console.log(error);

      toast.error(
        error?.response?.data?.error?.message ||
        error?.message
      );
    }
  };

  const totalCalories = entries.reduce(
    (sum, e) => sum + e.calories,
    0
  );

  const groupedENtries:
    Record<
      "breakfast" |
      "lunch" |
      "dinner" |
      "snack",
      FoodEntry[]
    > = entries.reduce(
      (acc, entry) => {

        if (
          !acc[
            entry.mealType as keyof typeof acc
          ]
        ) {
          acc[
            entry.mealType as keyof typeof acc
          ] = [];
        }

        acc[
          entry.mealType as keyof typeof acc
        ].push(entry);

        return acc;
      },
      {
        breakfast: [],
        lunch: [],
        dinner: [],
        snack: []
      }
    );

  const handleQuickAdd = (
    activityName: string
  ) => {

    setFormData({
      ...formData,
      name: activityName
    });

    setShowForm(true);
  };

  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setLoading(true);

    const imageFormData = new FormData();

    imageFormData.append(
      "image",
      file
    );

    try {

      const { data } =
        await api.imageAnalysis.analyze(
          imageFormData
        );

      const result = data.result;

      let mealType = "";

      const hour =
        new Date().getHours();

      if (
        hour >= 0 &&
        hour < 12
      ) {
        mealType = "breakfast";

      } else if (
        hour >= 12 &&
        hour < 16
      ) {
        mealType = "lunch";

      } else if (
        hour >= 16 &&
        hour < 18
      ) {
        mealType = "snack";

      } else if (
        hour >= 18 &&
        hour < 24
      ) {
        mealType = "dinner";
      }

      if (
        !mealType ||
        !result.name ||
        !result.calories
      ) {
        return toast.error(
          "Missing data"
        );
      }

      const { data: newEntry } =
        await api.foodLogs.create({
          data: {
            name: result.name,
            calories:
              result.calories,
            mealType
          }
        })
        
      setAllFoodLogs((prev) => [
        ...prev,
        newEntry
      ]);

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      toast.success(
        "Food added successfully"
      );

    } catch (error: any) {

      console.log(error);

      toast.error(
        error?.response?.data?.error?.message ||
        error?.message
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntries();
  }, [allFoodLogs]);

  return (

    <div className="page-container">

      <div className="page-header">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
              Food Log
            </h1>

            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Track your daily intake
            </p>

          </div>

          <div className="text-right">

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Today's Total
            </p>

            <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {totalCalories} kcal
            </p>

          </div>

        </div>

      </div>

      <div className="page-content-grid">

        {!showForm && (

          <div className="space-y-4">

            <Card>

              <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-3">
                Quick Add
              </h3>

              <div className="flex flex-wrap gap-2">

                {quickActivitiesFoodLog.map(
                  (activity) => (

                    <button
                      key={activity.name}
                      onClick={() =>
                        handleQuickAdd(
                          activity.name
                        )
                      }
                      className="px-4 py-2 bg-slate-100 dark:bg-slate-800
                      hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl
                      text-sm font-medium text-slate-700 dark:text-slate-200
                      transition-colors"
                    >
                      {activity.emoji}{" "}
                      {activity.name}
                    </button>
                  )
                )}

              </div>

            </Card>

            <Button
              className="w-full"
              onClick={() =>
                setShowForm(true)
              }
            >
              <PlusIcon className="size-5" />
              Add Food Entry
            </Button>

            <Button
              className="w-full"
              onClick={() => {
                inputRef.current?.click();
              }}
            >
              <SparklesIcon className="size-5" />
              AI Food Snap
            </Button>

            <input
              onChange={handleImageChange}
              type="file"
              accept="image/*"
              hidden
              ref={inputRef}
            />

            {loading && (

              <div
                className="fixed inset-0 bg-slate-100/50
                dark:bg-slate-900/50 backdrop-blur flex items-center
                justify-center z-50"
              >
                <Loader2Icon className="size-8 text-emerald-600 dark:text-emerald-400 animate-spin" />
              </div>

            )}

          </div>
        )}

        {showForm && (

          <Card
            className="border-2 border-emerald-200
            dark:border-emerald-800"
          >

            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
              New Food Entry
            </h3>

            <form
              className="space-y-4"
              onSubmit={handleSubmit}
            >

              <Input
                label="Food Name"
                value={formData.name}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    name: v.toString()
                  })
                }
                placeholder="e.g. Grilled Chicken Salad"
                required
              />

              <Input
                label="Calories"
                type="number"
                value={formData.calories}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    calories: Number(v)
                  })
                }
                placeholder="e.g. 350"
                required
                min={1}
              />

              <Select
                label="Meal Type"
                value={formData.mealType}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    mealType: v.toString()
                  })
                }
                options={mealTypeOptions}
                placeholder="Select meal type"
                required
              />

              <div className="flex gap-3 pt-2">

                <Button
                  className="flex-1"
                  type="button"
                  variant="secondary"
                  onClick={() => {

                    setShowForm(false);

                    setFormData({
                      name: "",
                      calories: 0,
                      mealType: ""
                    });

                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="flex-1"
                >
                  Add Entry
                </Button>

              </div>

            </form>

          </Card>
        )}

        {entries.length === 0 ? (

          <Card className="text-center py-12">

            <div className="w-16 h-16 rounded-2xl bg-slate-100
            dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">

              <UtensilsCrossedIcon className="size-8 text-slate-400 dark:text-slate-500" />

            </div>

            <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-2">
              NO Food Logged Today
            </h3>

            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Start tracking your meals to stay on target
            </p>

          </Card>

        ) : (

          <div className="space-y-4">

            {[
              "breakfast",
              "lunch",
              "dinner",
              "snack"
            ].map((mealType) => {

              const mealTypeKey =
                mealType as keyof typeof groupedENtries;

              if (
                !groupedENtries[
                  mealTypeKey
                ].length
              ) return null;

              const MealIcon =
                mealIcons[mealTypeKey];

              const mealCalories =
                groupedENtries[
                  mealTypeKey
                ].reduce(
                  (sum, e) =>
                    sum + e.calories,
                  0
                );

              return (

                <Card key={mealType}>

                  <div className="flex items-center justify-between mb-4">

                    <div className="flex items-center gap-3">

                      <div
                        className={`p-3 rounded-xl ${mealColors[mealTypeKey]}`}
                      >
                        <MealIcon className="w-5 h-5" />
                      </div>

                      <h3 className="font-semibold capitalize">
                        {mealType}
                      </h3>

                    </div>

                    <span className="text-sm font-medium">
                      {mealCalories} kcal
                    </span>

                  </div>

                  <div className="space-y-2">

                    {groupedENtries[
                      mealTypeKey
                    ].map((entry) => (

                      <div
                        key={
                          entry.id ||
                          entry.documentId
                        }
                        className="food-entry-item"
                      >

                        <div className="flex-1">

                          <p className="font-medium text-slate-700 dark:text-slate-200">
                            {entry.name}
                          </p>

                        </div>

                        <div className="flex items-center gap-3">

                          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                            {entry.calories} kcal
                          </span>

                          <button
                            onClick={() =>
                              handleDelete(
                                entry?.documentId || ""
                              )
                            }
                            className="p-2 text-red-400
                            hover:text-red-600
                            hover:bg-red-50
                            dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <Trash2Icon className="w-4 h-4" />
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                </Card>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
};

export default Foodlog;