/** The number says how full the circle of a column is, in percent. */
export const columns = { "To do": 0, "In progress": 50, Done: 100 };

export type Column = keyof typeof columns;

export const names = Object.keys(columns) as Column[];

export interface Board01Task {
  id: number;
  column: Column;
  title: string;
  text?: string;
  label?: string;
  person?: string;
  due?: string;
  isUrgent?: boolean;
  steps?: { text: string; isDone: boolean }[];
}

export type Task = Board01Task;

export const example: Task[] = [
  { id: 1, column: "To do", title: "Draw the new icons", label: "Design", person: "Aziza Karimova", due: "Jan 12" },
  { id: 2, column: "To do", title: "Write the welcome letter", label: "Text", person: "Olga Petrova", due: "Jan 15" },
  {
    id: 3,
    column: "In progress",
    title: "Pay by card",
    text: "Customers ask for it every day.",
    label: "Code",
    person: "Timur Aliev",
    due: "Tomorrow",
    isUrgent: true,
    steps: [
      { text: "Connect the bank", isDone: true },
      { text: "Show a receipt", isDone: true },
      { text: "Try it with a real card", isDone: false },
    ],
  },
  { id: 4, column: "In progress", title: "Make the search faster", label: "Code", person: "Daniel Kim", due: "Jan 9" },
  { id: 5, column: "Done", title: "Page with prices", label: "Design", person: "Aziza Karimova" },
];
