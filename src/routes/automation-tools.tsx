import { createFileRoute, Link } from "@tanstack/react-router";

import { Bullets, CtaBand, Gold, Section, WhatsAppButton } from "@/components/site/primitives";
import { ComingSoon, WaitlistButton } from "@/components/site/product";
import { TaskScreen } from "@/components/site/tool-screens";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/automation-tools")({
  head: () =>
    seo(
      "Task and Team Workflow, Coming Soon | United Technologies",
      "Turn work requirements into tasks, assign them by availability and workload, track progress and get daily reports. Join the waitlist.",
    ),
  component: TaskWorkflow,
});

function TaskWorkflow() {
  return (
    <>
      <Section className="pb-0 md:pb-0">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <ComingSoon />
            <h1 className="mt-4 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
              Task and <Gold>Team Workflow</Gold>
            </h1>
            <p className="mt-4 leading-relaxed text-muted-foreground lg:text-lg">
              Write down what needs to be done. The tool plans it, assigns it and keeps you posted.
            </p>
            <Bullets
              className="mt-5"
              items={[
                "Turn work requirements into tasks with time estimates",
                "Assign and schedule by availability and workload",
                "Track notifications, acknowledgements and progress",
                "Collect daily updates and send reports to the manager",
              ]}
            />
            <div className="mt-7">
              <WaitlistButton product="task-workflow" />
            </div>
          </div>
          <TaskScreen />
        </div>
      </Section>
      <CtaBand
        title={
          <>
            Need something <Gold>automated today?</Gold>
          </>
        }
        text="WhatsApp Automation and Juno AI are the places to start while this tool is being built."
      >
        <Button asChild size="lg">
          <Link to="/whatsapp-automation">See WhatsApp Automation</Link>
        </Button>
        <WhatsAppButton />
      </CtaBand>
    </>
  );
}
