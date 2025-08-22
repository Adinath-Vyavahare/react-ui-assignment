import DataTable from "./DataTable";
import type { Column } from "./DataTable";
import type { Meta, StoryObj } from "@storybook/react";

type User = { id: number; name: string; age: number; city: string };

const users: User[] = [
  { id: 1, name: "Adi", age: 22, city: "Ahmednagar" },
  { id: 2, name: "Ravi", age: 28, city: "Pune" },
  { id: 3, name: "Neha", age: 25, city: "Mumbai" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "city", title: "City", dataIndex: "city" },
];

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  render: () => (
    <DataTable
      data={users}
      columns={columns}
      selectable
      multiple
      onRowSelect={(rows) => console.log("Selected:", rows)}
    />
  ),
};

export const Loading: Story = {
  render: () => <DataTable data={[]} columns={columns} loading />,
};
