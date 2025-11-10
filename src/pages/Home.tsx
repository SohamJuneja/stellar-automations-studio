import React from "react";
import { Code, Layout, Text } from "@stellar/design-system";
import { GuessTheNumber } from "../components/GuessTheNumber";
import { AutomationHub } from "../components/AutomationHub";

const Home: React.FC = () => (
  <Layout.Content>
    <Layout.Inset>
      <Text as="h1" size="xl">
        Welcome to Automations Studio!
      </Text>
      <Text as="p" size="md">
        Create automated token distribution rules on Stellar with time-based triggers.
        This dapp demonstrates the Automation Hub smart contract that enables scheduled
        token transfers to multiple recipients.
      </Text>

      <Text as="h2" size="lg">
        Automation Hub - Rule-Based Token Distribution
      </Text>
      <Text as="p" size="md">
        The Automation Hub contract allows you to create rules that automatically
        distribute tokens to multiple recipients based on time intervals and balance conditions.
      </Text>
      <AutomationHub />

      <Text as="h2" size="lg" style={{ marginTop: "3rem" }}>
        Example: Guess The Number
      </Text>
      <Text as="p" size="md">
        Here's an example contract included with the scaffold template.
      </Text>
      <GuessTheNumber />

      <Text as="h2" size="lg" style={{ marginTop: "3rem" }}>
        Develop your contracts
      </Text>
      <Text as="p" size="md">
        Take a look in the <Code size="md">contracts/</Code> directory. The{" "}
        <Code size="md">automation-hub</Code> contract demonstrates how to build
        complex automation logic with token transfers, time-based triggers, and
        multi-recipient splits using basis points.
      </Text>
      <Text as="p" size="md">
        As you update your contracts, <Code size="md">stellar scaffold watch</Code>{" "}
        command will automatically recompile them and update the dapp with the latest changes.
      </Text>

      <Text as="h2" size="lg">
        Interact with contracts from the frontend
      </Text>
      <Text as="p" size="md">
        Scaffold stellar automatically builds, deploys, and generates frontend
        packages (TypeScript bindings) for each of your contracts. Import them like this:
      </Text>
      <pre>
        <Code size="md">import contract from "./contracts/automation_hub";</Code>
      </pre>
      <Text as="p" size="md">
        If your contract emits events, check out the <Code size="md">useSubscription</Code>{" "}
        hook in the <Code size="md">hooks/</Code> folder to listen to them.
      </Text>

      <Text as="h2" size="lg">
        Deploy your app
      </Text>
      <Text as="p" size="md">
        To deploy your contracts, use the{" "}
        <Code size="md">stellar contract deploy</Code> command to deploy
        to the Stellar Testnet or Mainnet.
      </Text>
      <Text as="p" size="md">
        Build your frontend application code with{" "}
        <Code size="md">npm run build</Code> and deploy the output in the{" "}
        <Code size="md">dist/</Code> directory.
      </Text>
    </Layout.Inset>
  </Layout.Content>
);

export default Home;
