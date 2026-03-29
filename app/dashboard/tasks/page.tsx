'use client';
import TaskCard, { Task } from "@/components/dashboard/TaskCard";

const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Deploy authentication service to production",
    description: "Push the latest OAuth2 integration to prod and verify token refresh flows are working correctly across all client apps.",
    deadline: new Date(Date.now() - 1 * 60 * 60 * 1000 - 12 * 60 * 1000), // overdue by 1h 12m
    status: "in_progress",
    escalationLevel: 3,
    assignedTo: { name: "Sara Chen", initials: "SC" },
    assignedBy: { name: "Marcus Webb", initials: "MW" },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 25 * 60 * 1000),
  },
  {
    id: "2",
    title: "Review Q2 infrastructure cost report",
    description: "Go through the AWS billing breakdown and flag any unexpected spikes before the board meeting on Friday.",
    deadline: new Date(Date.now() + 2 * 60 * 60 * 1000 + 34 * 60 * 1000), // due in ~2h 34m
    status: "pending",
    escalationLevel: 1,
    assignedTo: { name: "Jordan Lee", initials: "JL" },
    assignedBy: { name: "Sara Chen", initials: "SC" },
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 40 * 60 * 1000),
  },
  {
    id: "3",
    title: "Migrate legacy user records to new schema",
    description: "Run the backfill script against the staging DB, verify row counts match, then schedule the prod window.",
    deadline: new Date(Date.now() + 18 * 60 * 60 * 1000), // due in 18h — comfortable
    status: "completed",
    escalationLevel: 0,
    assignedTo: { name: "Marcus Webb", initials: "MW" },
    assignedBy: { name: "Jordan Lee", initials: "JL" },
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
];


export default function Tasks() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-md mx-auto flex flex-col gap-3">
        {sampleTasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={(t) => console.log("clicked", t.id)} />
        ))}
      </div>
    </div>
  );
}