"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  Clock,
  Edit3,
  Plus,
  Trash2,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
  ItineraryActivity,
  ItineraryDayPlan,
  ItinerarySlot,
} from "@/types/trip-planner";
import { cn } from "@/lib/utils";

interface ItineraryDayProps {
  day: ItineraryDayPlan;
  onAddActivity: (
    dayNumber: number,
    slot: ItinerarySlot,
    title: string,
    notes: string
  ) => void;
  onRemoveActivity: (dayNumber: number, activityId: string) => void;
  onMoveActivity: (
    dayNumber: number,
    activityId: string,
    direction: "up" | "down"
  ) => void;
  onUpdateActivityNote: (
    dayNumber: number,
    activityId: string,
    notes: string
  ) => void;
}

const SLOT_BADGE_STYLES: Record<ItinerarySlot, string> = {
  Morning: "bg-ucg-champagne/45 text-ucg-teal",
  Afternoon: "bg-ucg-sage/30 text-ucg-teal",
  Evening: "bg-ucg-teal text-ucg-ivory",
};

export function ItineraryDay({
  day,
  onAddActivity,
  onRemoveActivity,
  onMoveActivity,
  onUpdateActivityNote,
}: ItineraryDayProps) {
  const [addingOpen, setAddingOpen] = useState(false);
  const [newSlot, setNewSlot] = useState<ItinerarySlot>("Afternoon");
  const [newTitle, setNewTitle] = useState("");
  const [newNotes, setNewNotes] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddActivity(day.dayNumber, newSlot, newTitle.trim(), newNotes.trim());
    setNewTitle("");
    setNewNotes("");
    setAddingOpen(false);
  };

  return (
    <article className="rounded-2xl border border-ucg-mist bg-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ucg-mist pb-4">
        <div>
          <span className="inline-flex rounded-full bg-ucg-teal px-3 py-0.5 text-xs font-semibold text-ucg-ivory">
            Day {day.dayNumber}
          </span>
          <h3 className="mt-2 font-heading text-lg sm:text-xl font-bold text-ucg-teal">
            {day.title}
          </h3>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setAddingOpen((prev) => !prev)}
          className="h-9 rounded-xl border-ucg-teal/25 bg-ucg-ivory text-xs font-semibold text-ucg-teal hover:bg-ucg-mist gap-1.5"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          <span>Add Activity</span>
        </Button>
      </div>

      {addingOpen && (
        <form
          onSubmit={handleAddSubmit}
          className="rounded-xl border border-ucg-sage/70 bg-ucg-ivory/80 p-4 space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-ucg-teal">
            Add custom activity to Day {day.dayNumber}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-3">
              <label htmlFor={`add-slot-${day.dayNumber}`} className="sr-only">
                Time slot
              </label>
              <select
                id={`add-slot-${day.dayNumber}`}
                value={newSlot}
                onChange={(e) => setNewSlot(e.target.value as ItinerarySlot)}
                className="h-10 w-full rounded-xl border border-[#DCE1D8] bg-[#FBF9F4] px-3 text-xs font-semibold text-ucg-teal"
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </select>
            </div>
            <div className="sm:col-span-5">
              <Input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Activity title (e.g. Local market walk)"
                aria-label="New activity title"
                className="h-10 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-xs"
              />
            </div>
            <div className="sm:col-span-4">
              <Input
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Optional note"
                aria-label="New activity note"
                className="h-10 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setAddingOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="rounded-lg bg-ucg-teal text-xs font-semibold text-ucg-ivory hover:bg-ucg-teal-dark"
            >
              Save Activity
            </Button>
          </div>
        </form>
      )}

      {day.activities.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ucg-mist p-4 text-sm text-ucg-charcoal/70 text-center">
          No activities on Day {day.dayNumber} yet. Use &ldquo;Add Activity&rdquo;
          above to customize this day.
        </p>
      ) : (
        <div className="space-y-3.5">
          {day.activities.map((act: ItineraryActivity, idx: number) => {
            const isEditingNote = editingNoteId === act.id;
            return (
              <div
                key={act.id}
                className="rounded-xl border border-ucg-mist bg-ucg-ivory/65 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        SLOT_BADGE_STYLES[act.slot]
                      )}
                    >
                      {act.slot}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-ucg-charcoal/65">
                      <Clock className="size-3" aria-hidden="true" />
                      {act.approxTimeLabel}
                    </span>
                  </div>

                  {/* Reorder / Edit note / Remove */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        onMoveActivity(day.dayNumber, act.id, "up")
                      }
                      aria-label={`Move ${act.title} up`}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-ucg-mist bg-card text-ucg-charcoal/75 hover:text-ucg-teal disabled:opacity-35"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === day.activities.length - 1}
                      onClick={() =>
                        onMoveActivity(day.dayNumber, act.id, "down")
                      }
                      aria-label={`Move ${act.title} down`}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-ucg-mist bg-card text-ucg-charcoal/75 hover:text-ucg-teal disabled:opacity-35"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingNoteId(isEditingNote ? null : act.id)
                      }
                      aria-label={`Edit notes for ${act.title}`}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-ucg-mist bg-card text-ucg-charcoal/75 hover:text-ucg-teal"
                    >
                      <Edit3 className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveActivity(day.dayNumber, act.id)}
                      aria-label={`Remove ${act.title}`}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-ucg-mist bg-card text-ucg-charcoal/75 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-heading text-base font-bold text-ucg-teal">
                    {act.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ucg-charcoal/80">
                    {act.description}
                  </p>
                </div>

                {(act.travelNote || act.mealSuggestion) && (
                  <div className="flex flex-wrap gap-3 pt-1 text-xs text-ucg-charcoal/75">
                    {act.travelNote && (
                      <span className="rounded-md bg-ucg-mist/70 px-2 py-0.5 font-medium text-ucg-teal">
                        Transit: {act.travelNote}
                      </span>
                    )}
                    {act.mealSuggestion && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-ucg-champagne/30 px-2 py-0.5 font-medium text-ucg-teal">
                        <Utensils className="size-3" aria-hidden="true" />
                        {act.mealSuggestion}
                      </span>
                    )}
                  </div>
                )}

                {isEditingNote ? (
                  <div className="pt-1 flex items-center gap-2">
                    <Input
                      type="text"
                      value={act.notes}
                      onChange={(e) =>
                        onUpdateActivityNote(
                          day.dayNumber,
                          act.id,
                          e.target.value
                        )
                      }
                      placeholder="Add personal reminder or note..."
                      aria-label={`Personal note for ${act.title}`}
                      className="h-9 rounded-lg border-[#DCE1D8] bg-[#FBF9F4] text-xs"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setEditingNoteId(null)}
                      className="h-9 rounded-lg bg-ucg-teal text-xs text-ucg-ivory"
                    >
                      Done
                    </Button>
                  </div>
                ) : (
                  act.notes && (
                    <p className="rounded-lg border border-ucg-mist bg-card px-3 py-1.5 text-xs text-ucg-teal">
                      <strong>Note:</strong> {act.notes}
                    </p>
                  )
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
