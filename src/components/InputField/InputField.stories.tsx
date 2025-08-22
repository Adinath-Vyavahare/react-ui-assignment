import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";
import { useState } from "react";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Username: Story = {
  render: () => {
    const [username, setUsername] = useState("");
    return (
      <InputField
        label="Username"
        placeholder="Enter username"
        value={username}
        onChange={setUsername}
        allowClear
      />
    );
  },
};

export const Password: Story = {
  render: () => {
    const [password, setPassword] = useState("");
    return (
      <InputField
        label="Password"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={setPassword}
        passwordToggle
      />
    );
  },
};
