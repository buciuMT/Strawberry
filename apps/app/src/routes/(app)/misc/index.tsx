import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  Breadcrumb,
  Button,
  Checkbox,
  Collapsible,
  Combobox,
  Dialog,
  Empty,
  Field,
  Fieldset,
  Form,
  Frame,
  Group,
  Heading,
  Input,
  Label,
  Menu,
  Meter,
  Popover,
  PreviewCard,
  Progress,
  Radio,
  Select,
  Sheet,
  Slider,
  Spinner,
  Switch,
  Tabs,
  Text,
  Textarea,
  Toast,
  Toggle,
  Toolbar,
  Tooltip,
} from "@strawberry/ui";
import { sleep } from "@strawberry/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import React from "react";
import AlignCenter from "~icons/iconoir/align-center";
import AlignLeft from "~icons/iconoir/align-left";
import AlignRight from "~icons/iconoir/align-right";
import Archive from "~icons/iconoir/archive";
import Bold from "~icons/iconoir/bold";
import Book from "~icons/iconoir/book";
import Check from "~icons/iconoir/check";
import CheckCircle from "~icons/iconoir/check-circle";
import Copy from "~icons/iconoir/copy";
import DollarSign from "~icons/iconoir/dollar";
import Edit from "~icons/iconoir/edit-pencil";
import SkipForward from "~icons/iconoir/forward";
import InfoCircle from "~icons/iconoir/info-circle";
import Italic from "~icons/iconoir/italic";
import LongArrowUpLeft from "~icons/iconoir/long-arrow-up-left";
import MediaVideoList from "~icons/iconoir/media-video-list";
import Ellipsis from "~icons/iconoir/more-horiz";
import Files from "~icons/iconoir/multiple-pages";
import ChevronDown from "~icons/iconoir/nav-arrow-down";
import PathArrow from "~icons/iconoir/path-arrow";
import Pause from "~icons/iconoir/pause";
import Percent from "~icons/iconoir/percentage";
import Play from "~icons/iconoir/play";
import Plus from "~icons/iconoir/plus";
import SkipBack from "~icons/iconoir/rewind";
import Share from "~icons/iconoir/share-ios";
import Star from "~icons/iconoir/star";
import Trash from "~icons/iconoir/trash";
import Underline from "~icons/iconoir/underline";
import WarningCircle from "~icons/iconoir/warning-circle";
import WarningTriangle from "~icons/iconoir/warning-triangle";
import Xmark from "~icons/iconoir/xmark";

export const Route = createFileRoute("/(app)/misc/")({
  component: RouteComponent,
});

function Section({
  maxWidth = true,
  ...props
}: {
  children: React.ReactNode;
  maxWidth?: boolean;
}) {
  return (
    <div className="relative rounded-xl border">
      <div className="flex h-[450px] w-full justify-center overflow-y-auto p-10 data-[align=start]:items-start data-[align=end]:items-end data-[align=center]:items-center max-sm:px-6">
        <div className={`flex w-full justify-center ${maxWidth ? "max-w-64" : ""}`}>
          {props.children}
        </div>
      </div>
    </div>
  );
}

function HStack(props: { children: React.ReactNode }) {
  return (
    <div className="flex flex-row flex-wrap items-center gap-4">{props.children}</div>
  );
}

function RouteComponent() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <Section>
        <Accordion.Root className="w-full">
          <Accordion.Item value="item-1">
            <Accordion.Trigger>What is Base UI?</Accordion.Trigger>
            <Accordion.Panel>
              Base UI is a library of high-quality unstyled React components for design
              systems and web apps.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="item-2">
            <Accordion.Trigger>How do I get started?</Accordion.Trigger>
            <Accordion.Panel>
              Head to the "Quick start" guide in the docs. If you've used unstyled
              libraries before, you'll feel at home.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="item-3">
            <Accordion.Trigger>Can I use it for my project?</Accordion.Trigger>
            <Accordion.Panel>Of course! Base UI is free and open source.</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </Section>

      <Section>
        <div className="flex flex-col flex-wrap gap-4">
          <Alert.Root>
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>

          <Alert.Root>
            <InfoCircle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>

          <Alert.Root>
            <InfoCircle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
            <Alert.Action>
              <Button size="xs" variant="ghost">
                Dismiss
              </Button>
              <Button size="xs">Ok</Button>
            </Alert.Action>
          </Alert.Root>

          <Alert.Root variant="info">
            <InfoCircle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>

          <Alert.Root variant="success">
            <CheckCircle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>

          <Alert.Root variant="warning">
            <WarningTriangle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>

          <Alert.Root variant="error">
            <WarningCircle />
            <Alert.Title>Heads up!</Alert.Title>
            <Alert.Description>
              Describe what can be done about it here.
            </Alert.Description>
          </Alert.Root>
        </div>
      </Section>

      <Section>
        <AlertDialog.Root>
          <AlertDialog.Trigger render={<Button />}>Delete Account</AlertDialog.Trigger>

          <AlertDialog.Popup>
            <AlertDialog.Header>
              <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
              <AlertDialog.Description>
                This action cannot be undone. This will permanently delete your account
                and remove your data from our servers.
              </AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Close render={<Button variant="ghost" />}>
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close render={<Button variant="destructive" />}>
                Delete Account
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Popup>
        </AlertDialog.Root>

        <AlertDialog.Root>
          <AlertDialog.Trigger render={<Button />}>Delete Account</AlertDialog.Trigger>

          <AlertDialog.Popup>
            <AlertDialog.Header>
              <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
              <AlertDialog.Description>
                This action cannot be undone. This will permanently delete your account
                and remove your data from our servers.
              </AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Footer variant="bare">
              <AlertDialog.Close render={<Button variant="ghost" />}>
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close render={<Button variant="destructive" />}>
                Delete Account
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Popup>
        </AlertDialog.Root>
      </Section>

      <Section>
        <div className="flex flex-col flex-wrap gap-4">
          <Autocomplete.Root items={fruits}>
            <Autocomplete.Input aria-label="Search items" placeholder="Search items…" />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root items={fruits} disabled>
            <Autocomplete.Input aria-label="Search items" placeholder="Search items…" />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root items={fruits}>
            <Autocomplete.Input
              size="sm"
              aria-label="Search items"
              placeholder="Search items…"
            />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root items={fruits}>
            <Autocomplete.Input
              size="lg"
              aria-label="Search items"
              placeholder="Search items…"
            />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root mode="both" items={fruits}>
            <Autocomplete.Input aria-label="Search items" placeholder="Search items…" />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root autoHighlight items={fruits}>
            <Autocomplete.Input aria-label="Search items" placeholder="Search items…" />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root items={groupedTags}>
            <div className="flex flex-col items-start gap-2">
              <Autocomplete.Input aria-label="Search tags" placeholder="e.g. feature" />
            </div>
            <Autocomplete.Popup>
              <Autocomplete.Empty>No tags found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(group) => (
                  <React.Fragment key={group.value}>
                    <Autocomplete.Group items={group.items}>
                      <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                      <Autocomplete.Collection>
                        {(tag) => (
                          <Autocomplete.Item key={tag.id} value={tag}>
                            {tag.label}
                          </Autocomplete.Item>
                        )}
                      </Autocomplete.Collection>
                    </Autocomplete.Group>
                    <Autocomplete.Separator />
                  </React.Fragment>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>

          <Autocomplete.Root items={fruits}>
            <Autocomplete.Input
              aria-label="Search items"
              placeholder="Search items…"
              showClear
              showTrigger
            />
            <Autocomplete.Popup>
              <Autocomplete.Empty>No items found.</Autocomplete.Empty>
              <Autocomplete.List>
                {(item) => (
                  <Autocomplete.Item key={item.value} value={item}>
                    {item.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col flex-wrap gap-4">
          <Avatar.Root>
            <Avatar.Image
              alt="Luke Tracy"
              src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
            />
            <Avatar.Fallback>LT</Avatar.Fallback>
          </Avatar.Root>

          <Avatar.Root>
            <Avatar.Fallback>LT</Avatar.Fallback>
          </Avatar.Root>

          <div className="flex items-center gap-4">
            <Avatar.Root>
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>

            <Avatar.Root className="size-12">
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>

            <Avatar.Root className="size-16">
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>
          </div>

          <div className="flex items-center gap-4">
            <Avatar.Root className="rounded-md">
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>

            <Avatar.Root className="rounded-xl">
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>

            <Avatar.Root>
              <Avatar.Image
                alt="Luke Tracy"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>
          </div>

          <div className="flex -space-x-[0.6rem]">
            <Avatar.Root className="ring-2 ring-background">
              <Avatar.Image
                alt="U1"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=96&h=96&dpr=2&q=80"
              />
              <Avatar.Fallback>U1</Avatar.Fallback>
            </Avatar.Root>
            <Avatar.Root className="ring-2 ring-background">
              <Avatar.Image
                alt="U2"
                src="https://images.unsplash.com/photo-1628157588553-5eeea00af15c?w=96&h=96&dpr=2&q=80"
              />
              <Avatar.Fallback>U2</Avatar.Fallback>
            </Avatar.Root>
            <Avatar.Root className="ring-2 ring-background">
              <Avatar.Image
                alt="U3"
                src="https://images.unsplash.com/photo-1655874819398-c6dfbec68ac7?w=96&h=96&dpr=2&q=80"
              />
              <Avatar.Fallback>U3</Avatar.Fallback>
            </Avatar.Root>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col flex-wrap gap-4">
          <Breadcrumb.Root>
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link render={<Link to="." />}>Home</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator />
              <Breadcrumb.Item>
                <Breadcrumb.Link render={<Link to="." />}>Components</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator />
              <Breadcrumb.Item>
                <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>

          <Breadcrumb.Root>
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link render={<Link to="." />}>Home</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator> / </Breadcrumb.Separator>
              <Breadcrumb.Item>
                <Breadcrumb.Link render={<Link to="." />}>Components</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator> / </Breadcrumb.Separator>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <HStack>
            <Button variant="normal">Hello world</Button>
            <Button variant="outline">Hello world</Button>
            <Button variant="secondary">Hello world</Button>
            <Button variant="destructive">Hello world</Button>
            <Button variant="ghost">Hello world</Button>
            <Button variant="link">Hello world</Button>
          </HStack>

          <HStack>
            <Button size="xs">Hello world</Button>
            <Button size="sm">Hello world</Button>
            <Button>Hello world</Button>
            <Button size="lg">Hello world</Button>
            <Button size="xl">Hello world</Button>
          </HStack>

          <HStack>
            <Button size="xs" square>
              <Plus />
            </Button>
            <Button size="sm" square>
              <Plus />
            </Button>
            <Button square>
              <Plus />
            </Button>
            <Button size="lg" square>
              <Plus />
            </Button>
            <Button size="xl" square>
              <Plus />
            </Button>
          </HStack>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Label>
            <Checkbox.Item />
            Accept terms and conditions
          </Label>

          <Label>
            <Checkbox.Item defaultChecked disabled />
            Accept terms and conditions
          </Label>

          <Field.Root orientation="horizontal" render={<Field.Label />}>
            <Checkbox.Item defaultChecked />

            <Field.Content>
              <Text size="sm" weight="plus" variant="contrast" leading="sm">
                Accept terms and conditions
              </Text>
              <Field.Description size="sm">
                By clicking this checkbox, you agree to the terms and conditions.
              </Field.Description>
            </Field.Content>
          </Field.Root>

          <Field.Root orientation="horizontal" variant="card" render={<Field.Label />}>
            <Checkbox.Item defaultChecked />

            <Field.Content>
              <Text size="sm" weight="plus" variant="contrast" leading="sm">
                Accept terms and conditions
              </Text>
              <Field.Description size="sm">
                By clicking this checkbox, you agree to the terms and conditions.
              </Field.Description>
            </Field.Content>
          </Field.Root>
        </div>
      </Section>

      <Section>
        <Collapsible.Root>
          <Collapsible.Trigger className="inline-flex items-center gap-2 font-medium text-sm data-panel-open:[&_svg]:rotate-180">
            Show recovery keys
            <ChevronDown className="size-4" />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <ul className="flex flex-col gap-1 py-2 text-muted-foreground text-sm">
              <li className="rounded-sm bg-muted px-2 py-1 font-mono">4829-1735-6621</li>
              <li className="rounded-sm bg-muted px-2 py-1 font-mono">9182-6407-5532</li>
              <li className="rounded-sm bg-muted px-2 py-1 font-mono">3051-7924-9018</li>
            </ul>
          </Collapsible.Panel>
        </Collapsible.Root>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Combobox.Root autoHighlight items={fruits}>
            <Combobox.Input aria-label="Select a item" placeholder="Select a item…" />
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root disabled defaultValue={fruits[2]} items={fruits}>
            <Combobox.Input aria-label="Select a item" placeholder="Select a item…" />
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root items={fruits}>
            <Combobox.Input
              aria-label="Select a item"
              size="sm"
              placeholder="Select a item…"
            />
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root items={fruits}>
            <Combobox.Input
              aria-label="Select a item"
              size="lg"
              placeholder="Select a item…"
            />
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root items={fruits}>
            <Combobox.Input
              showClear
              showTrigger
              aria-label="Select a item"
              placeholder="Select a item…"
            />
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root items={groupedTags}>
            <div className="flex flex-col items-start gap-2">
              <Combobox.Input aria-label="Search tags" placeholder="e.g. feature" />
            </div>
            <Combobox.Popup>
              <Combobox.Empty>No tags found.</Combobox.Empty>
              <Combobox.List>
                {(group) => (
                  <React.Fragment key={group.value}>
                    <Combobox.Group items={group.items}>
                      <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                      <Combobox.Collection>
                        {(tag) => (
                          <Combobox.Item key={tag.id} value={tag}>
                            {tag.label}
                          </Combobox.Item>
                        )}
                      </Combobox.Collection>
                    </Combobox.Group>
                    <Combobox.Separator />
                  </React.Fragment>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root defaultValue={[fruits[0], fruits[4]]} items={fruits} multiple>
            <Combobox.Chips>
              <Combobox.Value>
                {(value: { value: string; label: string }[]) => (
                  <>
                    {value?.map((item) => (
                      <Combobox.Chip aria-label={item.label} key={item.value}>
                        {item.label}
                      </Combobox.Chip>
                    ))}
                    <Combobox.Input
                      aria-label="Select a item"
                      placeholder={value.length > 0 ? undefined : "Select a item..."}
                    />
                  </>
                )}
              </Combobox.Value>
            </Combobox.Chips>
            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>
              <Combobox.List>
                {(item) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Dialog.Root>
            <Dialog.Trigger render={<Button />}>Open Dialog</Dialog.Trigger>
            <Dialog.Popup className="sm:max-w-sm">
              <Form className="contents">
                <Dialog.Header>
                  <Dialog.Title>Edit profile</Dialog.Title>
                  <Dialog.Description>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Panel className="grid gap-4">
                  <Field.Root>
                    <Field.Label>Name</Field.Label>
                    <Input defaultValue="Margaret Welsh" type="text" />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Username</Field.Label>
                    <Input defaultValue="@maggie.welsh" type="text" />
                  </Field.Root>
                </Dialog.Panel>
                <Dialog.Footer>
                  <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
                  <Button type="submit">Save</Button>
                </Dialog.Footer>
              </Form>
            </Dialog.Popup>
          </Dialog.Root>

          <Dialog.Root>
            <Dialog.Trigger render={<Button />}>Open Dialog</Dialog.Trigger>
            <Dialog.Popup className="sm:max-w-sm">
              <Form className="contents">
                <Dialog.Header>
                  <Dialog.Title>Edit profile</Dialog.Title>
                  <Dialog.Description>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Panel className="grid gap-4">
                  <Field.Root>
                    <Field.Label>Name</Field.Label>
                    <Input defaultValue="Margaret Welsh" type="text" />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Username</Field.Label>
                    <Input defaultValue="@maggie.welsh" type="text" />
                  </Field.Root>
                </Dialog.Panel>
                <Dialog.Footer variant="bare">
                  <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
                  <Button type="submit">Save</Button>
                </Dialog.Footer>
              </Form>
            </Dialog.Popup>
          </Dialog.Root>

          <Dialog.Root>
            <Dialog.Trigger render={<Button />}>Terms & Conditions</Dialog.Trigger>
            <Dialog.Popup className="sm:max-w-md" showCloseButton={false}>
              <Dialog.Header>
                <Dialog.Title>Terms & Conditions</Dialog.Title>
              </Dialog.Header>
              <Dialog.Panel>
                <div className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Acceptance of Terms
                      </Heading>
                      <Text>
                        By accessing and using this website, users agree to comply with
                        and be bound by these Terms of Service. Users who do not agree
                        with these terms should discontinue use of the website
                        immediately.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        User Account Responsibilities
                      </Heading>
                      <Text>
                        Users are responsible for maintaining the confidentiality of their
                        account credentials. Any activities occurring under a user&apos;s
                        account are the sole responsibility of the account holder. Users
                        must notify the website administrators immediately of any
                        unauthorized account access.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Content Usage and Restrictions
                      </Heading>
                      <Text>
                        The website and its original content are protected by intellectual
                        property laws. Users may not reproduce, distribute, modify, create
                        derivative works, or commercially exploit any content without
                        explicit written permission from the website owners.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Limitation of Liability
                      </Heading>
                      <Text>
                        The website provides content &ldquo;as is&rdquo; without any
                        warranties. The website owners shall not be liable for direct,
                        indirect, incidental, consequential, or punitive damages arising
                        from user interactions with the platform.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        User Conduct Guidelines
                      </Heading>
                      <Text render={<ul />} className="list-disc pl-6">
                        <li>Not upload harmful or malicious content</li>
                        <li>Respect the rights of other users</li>
                        <li>Avoid activities that could disrupt website functionality</li>
                        <li>Comply with applicable local and international laws</li>
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Modifications to Terms
                      </Heading>
                      <Text>
                        The website reserves the right to modify these terms at any time.
                        Continued use of the website after changes constitutes acceptance
                        of the new terms.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Termination Clause
                      </Heading>
                      <Text>
                        The website may terminate or suspend user access without prior
                        notice for violations of these terms or for any other reason
                        deemed appropriate by the administration.
                      </Text>
                    </div>

                    <div className="space-y-1">
                      <Heading as="h4" size="lg" weight="plus" variant="contrast">
                        Governing Law
                      </Heading>
                      <Text>
                        These terms are governed by the laws of the jurisdiction where the
                        website is primarily operated, without regard to conflict of law
                        principles.
                      </Text>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
              <Dialog.Footer>
                <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
                <Button type="button">I agree</Button>
              </Dialog.Footer>
            </Dialog.Popup>
          </Dialog.Root>

          <Dialog.Root>
            <Dialog.Trigger render={<Button variant="outline" />}>
              Open parent
            </Dialog.Trigger>
            <Dialog.Popup showCloseButton={false}>
              <Dialog.Header>
                <Dialog.Title>Manage team member</Dialog.Title>
                <Dialog.Description>
                  View and manage a user in your team.
                </Dialog.Description>
              </Dialog.Header>
              <Dialog.Panel className="grid gap-4">
                <div className="grid gap-1">
                  <p className="text-muted-foreground text-sm">Name</p>
                  <p className="font-medium text-sm">Bora Baloglu</p>
                </div>
                <div className="grid gap-1">
                  <p className="text-muted-foreground text-sm">Email</p>
                  <p className="font-medium text-sm">bora@example.com</p>
                </div>
              </Dialog.Panel>
              <Dialog.Footer>
                <Dialog.Root>
                  <Dialog.Trigger render={<Button variant="outline" />}>
                    Edit details
                  </Dialog.Trigger>
                  <Dialog.Popup showCloseButton={false}>
                    <Dialog.Header>
                      <Dialog.Title>Edit details</Dialog.Title>
                      <Dialog.Description>
                        Make changes to the member&apos;s information.
                      </Dialog.Description>
                    </Dialog.Header>
                    <Dialog.Panel className="grid gap-4">
                      <Field.Root>
                        <Field.Label>Name</Field.Label>
                        <Input defaultValue="Bora Baloglu" type="text" />
                      </Field.Root>
                      <Field.Root>
                        <Field.Label>Email</Field.Label>
                        <Input defaultValue="bora@example.com" type="text" />
                      </Field.Root>
                    </Dialog.Panel>

                    <Dialog.Footer>
                      <Dialog.Close render={<Button variant="ghost" />}>
                        Cancel
                      </Dialog.Close>
                      <Button type="submit">Save changes</Button>
                    </Dialog.Footer>
                  </Dialog.Popup>
                </Dialog.Root>
              </Dialog.Footer>
            </Dialog.Popup>
          </Dialog.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Empty.Root>
            <Empty.Header>
              <Empty.Media>
                <PathArrow />
              </Empty.Media>
              <Empty.Title>No upcoming meetings</Empty.Title>
              <Empty.Description>Create a meeting to get started.</Empty.Description>
            </Empty.Header>
            <Empty.Content>
              <div className="flex gap-2">
                <Button size="sm" variant="normal">
                  Create meeting
                </Button>
                <Button size="sm">
                  <Book />
                  View docs
                </Button>
              </div>
            </Empty.Content>
          </Empty.Root>
        </div>
      </Section>

      <Section maxWidth={false}>
        <div className="w-full max-w-lg">
          <form>
            <Fieldset.Root>
              <Fieldset.Legend>Profile</Fieldset.Legend>
              <Field.Description>Fill in your profile information.</Field.Description>
              <Field.Separator />
              <Field.Group>
                <Field.Root orientation="responsive">
                  <Field.Content>
                    <Field.Label htmlFor="name">Name</Field.Label>
                    <Field.Description>
                      Provide your full name for identification
                    </Field.Description>
                  </Field.Content>
                  <Input id="name" placeholder="Evil Rabbit" required />
                </Field.Root>
                <Field.Separator />
                <Field.Root orientation="responsive">
                  <Field.Content>
                    <Field.Label htmlFor="lastName">Message</Field.Label>
                    <Field.Description>
                      You can write your message here. Keep it short, preferably under 100
                      characters.
                    </Field.Description>
                  </Field.Content>
                  <Textarea
                    id="message"
                    placeholder="Hello, world!"
                    required
                    className="min-h-[100px] resize-none sm:min-w-[300px]"
                  />
                </Field.Root>
                <Field.Separator />
                <Field.Root orientation="responsive">
                  <Button type="submit" variant="normal">
                    Submit
                  </Button>
                  <Button type="button">Cancel</Button>
                </Field.Root>
              </Field.Group>
            </Fieldset.Root>
          </form>
        </div>
      </Section>

      <Section maxWidth={false}>
        <div className="flex w-full max-w-4xl flex-col gap-4">
          <Frame.Root className="w-full">
            <Frame.Header>
              <Frame.Title>Section header</Frame.Title>
              <Frame.Description>Brief description about the section</Frame.Description>
            </Frame.Header>
            <Frame.Panel>
              <Heading as="h2" weight="plus" size="sm" variant="contrast">
                Section title
              </Heading>
              <Text as="p" size="sm">
                Section description
              </Text>
            </Frame.Panel>
            <Frame.Footer>
              <Text as="p" size="sm">
                Footer
              </Text>
            </Frame.Footer>
          </Frame.Root>

          <Frame.Root className="w-full">
            <Frame.Header>
              <Frame.Title>Section header</Frame.Title>
              <Frame.Description>Brief description about the section</Frame.Description>
            </Frame.Header>

            <Frame.Panel>
              <Heading as="h2" weight="plus" size="sm" variant="contrast">
                Separated panel
              </Heading>
              <Text as="p" size="sm">
                Section description
              </Text>
            </Frame.Panel>

            <Frame.Panel>
              <Heading as="h2" weight="plus" size="sm" variant="contrast">
                Separated panel
              </Heading>
              <Text as="p" size="sm">
                Section description
              </Text>
            </Frame.Panel>
          </Frame.Root>

          <Frame.Root className="w-full" stackedPanels>
            <Frame.Header>
              <Frame.Title>Section header</Frame.Title>
              <Frame.Description>Brief description about the section</Frame.Description>
            </Frame.Header>

            <Frame.Panel>
              <Heading as="h2" weight="plus" size="sm" variant="contrast">
                Separated panel
              </Heading>
              <Text as="p" size="sm">
                Section description
              </Text>
            </Frame.Panel>

            <Frame.Panel>
              <Heading as="h2" weight="plus" size="sm" variant="contrast">
                Separated panel
              </Heading>
              <Text as="p" size="sm">
                Section description
              </Text>
            </Frame.Panel>
          </Frame.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Group.Root aria-label="File actions">
            <Button size="sm">
              <Files />
              Files
            </Button>
            <Group.Separator />

            <Button size="sm">
              <MediaVideoList />
              Media
            </Button>

            <Group.Separator />
            <Menu.Root>
              <Menu.Trigger render={<Button aria-label="Menu" size="sm" square />}>
                <Ellipsis className="size-4" />
              </Menu.Trigger>
              <Menu.Popup align="end">
                <Menu.Item>
                  <Edit />
                  Edit
                </Menu.Item>
                <Menu.Item>
                  <Archive />
                  Archive
                </Menu.Item>
                <Menu.Item>
                  <Share />
                  Share
                </Menu.Item>
                <Menu.Item variant="destructive">
                  <Trash />
                  Delete
                </Menu.Item>
              </Menu.Popup>
            </Menu.Root>
          </Group.Root>

          <Group.Root aria-label="File actions">
            <Button>
              <Files />
              Files
            </Button>
            <Group.Separator />

            <Button>
              <MediaVideoList />
              Media
            </Button>

            <Group.Separator />
            <Menu.Root>
              <Menu.Trigger render={<Button aria-label="Menu" square />}>
                <Ellipsis className="size-4" />
              </Menu.Trigger>
              <Menu.Popup align="end">
                <Menu.Item>
                  <Edit />
                  Edit
                </Menu.Item>
                <Menu.Item>
                  <Archive />
                  Archive
                </Menu.Item>
                <Menu.Item>
                  <Share />
                  Share
                </Menu.Item>
                <Menu.Item variant="destructive">
                  <Trash />
                  Delete
                </Menu.Item>
              </Menu.Popup>
            </Menu.Root>
          </Group.Root>

          <Group.Root aria-label="File actions">
            <Button size="lg">
              <Files />
              Files
            </Button>
            <Group.Separator />

            <Button size="lg">
              <MediaVideoList />
              Media
            </Button>
            <Group.Separator />
            <Menu.Root>
              <Menu.Trigger render={<Button aria-label="Menu" size="lg" square />}>
                <Ellipsis className="size-4" />
              </Menu.Trigger>
              <Menu.Popup align="end">
                <Menu.Item>
                  <Edit />
                  Edit
                </Menu.Item>
                <Menu.Item>
                  <Archive />
                  Archive
                </Menu.Item>
                <Menu.Item>
                  <Share />
                  Share
                </Menu.Item>
                <Menu.Item variant="destructive">
                  <Trash />
                  Delete
                </Menu.Item>
              </Menu.Popup>
            </Menu.Root>
          </Group.Root>

          <Group.Root aria-label="Url input">
            <Input aria-label="Url" defaultValue="https://coss.com" type="text" />
            <Group.Separator />
            <Button aria-label="Copy" square>
              <Check />
            </Button>
          </Group.Root>

          <Group.Root aria-label="Domain input">
            <Group.Text render={<Label aria-label="Domain" htmlFor="domain" />}>
              https://
            </Group.Text>
            <Group.Separator />
            <Input aria-label="Domain" defaultValue="coss.com" id="domain" type="text" />
          </Group.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Input aria-label="Enter text" placeholder="Enter text" size="sm" type="text" />
          <Input aria-label="Enter text" placeholder="Enter text" type="text" />
          <Input aria-label="Enter text" placeholder="Enter text" size="lg" type="text" />
          <Input aria-label="Disabled" disabled placeholder="Disabled" type="text" />
          <Input aria-label="File" type="file" />

          <div className="flex flex-col items-start gap-2">
            <Label>Email</Label>
            <Input aria-label="Email" placeholder="you@example.com" type="email" />
          </div>

          <div className="flex gap-2">
            <Input aria-label="Email" placeholder="you@example.com" type="email" />
            <Button>Send</Button>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Menu.Root>
            <Menu.Trigger render={<Button variant="outline" />}>Open menu</Menu.Trigger>
            <Menu.Popup>
              <Menu.Group>
                <Menu.GroupLabel>Playback</Menu.GroupLabel>
                <Menu.Item>
                  <Play />
                  Play
                  <Menu.Shortcut>⌘P</Menu.Shortcut>
                </Menu.Item>
                <Menu.Item disabled>
                  <Pause />
                  Pause
                  <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
                </Menu.Item>
                <Menu.Item>
                  <SkipBack />
                  Previous
                  <Menu.Shortcut>⌘[</Menu.Shortcut>
                </Menu.Item>
                <Menu.Item>
                  <SkipForward />
                  Next
                  <Menu.Shortcut>⌘]</Menu.Shortcut>
                </Menu.Item>
              </Menu.Group>
              <Menu.Separator />
              <Menu.CheckboxItem>Shuffle</Menu.CheckboxItem>
              <Menu.CheckboxItem>Repeat</Menu.CheckboxItem>
              <Menu.CheckboxItem disabled>Enhanced Audio</Menu.CheckboxItem>
              <Menu.Separator />
              <Menu.Group>
                <Menu.GroupLabel>Sort by</Menu.GroupLabel>
                <Menu.RadioGroup>
                  <Menu.RadioItem value="artist">Artist</Menu.RadioItem>
                  <Menu.RadioItem value="album">Album</Menu.RadioItem>
                  <Menu.RadioItem value="title">Title</Menu.RadioItem>
                </Menu.RadioGroup>
              </Menu.Group>
              <Menu.Separator />
              <Menu.Sub>
                <Menu.SubTrigger>Add to Playlist</Menu.SubTrigger>
                <Menu.SubPopup>
                  <Menu.Item>Jazz</Menu.Item>
                  <Menu.Sub>
                    <Menu.SubTrigger>Rock</Menu.SubTrigger>
                    <Menu.SubPopup>
                      <Menu.Item>Hard Rock</Menu.Item>
                      <Menu.Item>Soft Rock</Menu.Item>
                      <Menu.Item>Classic Rock</Menu.Item>
                      <Menu.Separator />
                      <Menu.Item>Metal</Menu.Item>
                      <Menu.Item>Punk</Menu.Item>
                      <Menu.Item>Grunge</Menu.Item>
                      <Menu.Item>Alternative</Menu.Item>
                      <Menu.Item>Indie</Menu.Item>
                      <Menu.Item>Electronic</Menu.Item>
                    </Menu.SubPopup>
                  </Menu.Sub>
                  <Menu.Item>Pop</Menu.Item>
                </Menu.SubPopup>
              </Menu.Sub>
              <Menu.Separator />
              <Menu.Item variant="destructive">
                <Trash />
                Delete
                <Menu.Shortcut>⌘⌫</Menu.Shortcut>
              </Menu.Item>
            </Menu.Popup>
          </Menu.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Meter.Root value={75} className="w-64">
            <div className="flex items-center justify-between gap-2">
              <Meter.Label>Storage usage</Meter.Label>
              <Meter.Value />
            </div>
            <Meter.Track>
              <Meter.Indicator />
            </Meter.Track>
          </Meter.Root>

          <Meter.Root max={5} value={3}>
            <div className="flex items-center justify-between gap-2">
              <Meter.Label>Rating</Meter.Label>
              <Meter.Value>{(_, value) => `${value} / 5`}</Meter.Value>
            </div>
            <Meter.Track>
              <Meter.Indicator />
            </Meter.Track>
          </Meter.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline" />}>
              Open Popover
            </Popover.Trigger>
            <Popover.Popup className="w-80">
              <div className="mb-4">
                <Popover.Title className="text-base">Send us feedback</Popover.Title>
                <Popover.Description>Let us know how we can improve.</Popover.Description>
              </div>
              <Form>
                <Field.Root>
                  <Input
                    aria-label="Send feedback"
                    id="feedback"
                    placeholder="How can we improve?"
                  />
                </Field.Root>
                <Button type="submit">Send feedback</Button>
              </Form>
            </Popover.Popup>
          </Popover.Root>

          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline" />}>
              Open Popover
            </Popover.Trigger>
            <Popover.Popup className="w-80">
              <Popover.Close
                aria-label="Close"
                className="absolute end-2 top-2"
                render={<Button square variant="ghost" />}
              >
                <Xmark />
              </Popover.Close>
              <div className="mb-2">
                <Popover.Title className="text-base">Notifications</Popover.Title>
                <Popover.Description>
                  You are all caught up. Good job!
                </Popover.Description>
              </div>
              <Popover.Close render={<Button />}>Close</Popover.Close>
            </Popover.Popup>
          </Popover.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <PreviewCard.Root>
            <PreviewCard.Trigger render={<Button variant="ghost" />}>
              coss.com/ui
            </PreviewCard.Trigger>

            <PreviewCard.Popup>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <Heading size="sm" as="h4" weight="plus">
                    coss.com/ui
                  </Heading>
                  <Text size="sm" as="p">
                    Beautifully designed components that you can copy and paste into your
                    apps.
                  </Text>
                </div>

                <div className="flex items-center gap-4 text-muted-foreground text-xs">
                  <div className="flex items-center gap-1">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-blue-500"
                    />
                    <span>TypeScript</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="size-3.5" />
                    <span>58.2k</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <LongArrowUpLeft className="size-3.5" />
                    <span>5.1k</span>
                  </div>
                </div>
              </div>
            </PreviewCard.Popup>
          </PreviewCard.Root>
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Progress.Root value={60}>
            <div className="flex items-center justify-between gap-2">
              <Progress.Label>Export data</Progress.Label>
              <Progress.Value />
            </div>
            <Progress.Track>
              <Progress.Indicator />
            </Progress.Track>
          </Progress.Root>

          <Progress.Root max={512} value={502}>
            <div className="flex items-center justify-between gap-2">
              <Progress.Label>Upload</Progress.Label>
              <Progress.Value>{(_, value) => `${value} / 512`}</Progress.Value>
            </div>
            <Progress.Track>
              <Progress.Indicator />
            </Progress.Track>
          </Progress.Root>
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Radio.Group defaultValue="next">
            <Label>
              <Radio.Item value="next" /> Next.js
            </Label>
            <Label>
              <Radio.Item value="vite" /> Vite
            </Label>
            <Label>
              <Radio.Item value="astro" /> Astro
            </Label>
          </Radio.Group>

          <Radio.Group defaultValue="r-1">
            <Field.Root orientation="horizontal" render={<Field.Label />}>
              <Radio.Item value="r-1" />

              <Field.Content>
                <Text size="sm" weight="plus" variant="contrast" leading="sm">
                  Free
                </Text>
                <Field.Description size="xs">
                  Basic features for personal use.
                </Field.Description>
              </Field.Content>
            </Field.Root>

            <Field.Root orientation="horizontal" render={<Field.Label />}>
              <Radio.Item value="r-2" />
              <Field.Content>
                <Text size="sm" weight="plus" variant="contrast" leading="sm">
                  Pro
                </Text>
                <Field.Description size="xs">
                  Advanced tools for professionals.
                </Field.Description>
              </Field.Content>
            </Field.Root>
          </Radio.Group>

          <Radio.Group defaultValue="r-1">
            <Field.Root orientation="horizontal" variant="card" render={<Field.Label />}>
              <Field.Content>
                <Text size="sm" weight="plus" variant="contrast" leading="sm">
                  Free
                </Text>
                <Field.Description size="xs">
                  Basic features for personal use.
                </Field.Description>
              </Field.Content>

              <Radio.Item value="r-1" />
            </Field.Root>

            <Field.Root orientation="horizontal" variant="card" render={<Field.Label />}>
              <Field.Content>
                <Text size="sm" weight="plus" variant="contrast" leading="sm">
                  Pro
                </Text>
                <Field.Description size="xs">
                  Advanced tools for professionals.
                </Field.Description>
              </Field.Content>

              <Radio.Item value="r-2" />
            </Field.Root>
          </Radio.Group>
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Select.Root defaultValue="apple" items={fruits}>
            <Select.Trigger size="sm">
              <Select.Value />
            </Select.Trigger>
            <Select.Popup>
              {fruits.map(({ label, value }) => (
                <Select.Item key={value} value={value}>
                  {label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>

          <Select.Root defaultValue="apple" items={fruits}>
            <Select.Trigger>
              <Select.Value />
            </Select.Trigger>
            <Select.Popup>
              {fruits.map(({ label, value }) => (
                <Select.Item key={value} value={value}>
                  {label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>

          <Select.Root defaultValue="apple" items={fruits}>
            <Select.Trigger size="lg">
              <Select.Value />
            </Select.Trigger>
            <Select.Popup>
              {fruits.map(({ label, value }) => (
                <Select.Item key={value} value={value}>
                  {label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>

          <Select.Root defaultValue="apple" items={fruits}>
            <Select.Trigger>
              <Select.Value />
            </Select.Trigger>
            <Select.Popup alignItemWithTrigger={false}>
              {fruits.map(({ label, value }) => (
                <Select.Item key={value} value={value}>
                  {label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>

          <Select.Root
            aria-label="Select framework"
            items={[...placeholder, ...frontend, ...backend]}
          >
            <Select.Trigger>
              <Select.Value />
            </Select.Trigger>
            <Select.Popup>
              <Select.Group>
                <Select.GroupLabel>Frontend</Select.GroupLabel>
                {frontend.map(({ label, value }) => (
                  <Select.Item key={value} value={value}>
                    {label}
                  </Select.Item>
                ))}
              </Select.Group>
              <Select.Separator />
              <Select.Group>
                <Select.GroupLabel>Backend</Select.GroupLabel>
                {backend.map(({ label, value }) => (
                  <Select.Item key={value} value={value}>
                    {label}
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Popup>
          </Select.Root>

          <Select.Root
            aria-label="Select languages"
            defaultValue={["javascript", "typescript"]}
            multiple
          >
            <Select.Trigger>
              <Select.Value>
                {(value: string[]) =>
                  value.length
                    ? `${languages[value[0]]}${value.length > 1 ? ` (+${value.length - 1} more)` : ""}`
                    : "Select languages..."
                }
              </Select.Value>
            </Select.Trigger>
            <Select.Popup alignItemWithTrigger={false}>
              {Object.keys(languages).map((value) => (
                <Select.Item key={value} value={value}>
                  {languages[value]}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Sheet.Root>
            <Sheet.Trigger render={<Button />}>Open Sheet</Sheet.Trigger>
            <Sheet.Popup>
              <Form className="contents">
                <Sheet.Header>
                  <Sheet.Title>Edit profile</Sheet.Title>
                  <Sheet.Description>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel className="grid gap-4">
                  <Field.Root>
                    <Field.Label>Name</Field.Label>
                    <Input defaultValue="Margaret Welsh" type="text" />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Username</Field.Label>
                    <Input defaultValue="@maggie.welsh" type="text" />
                  </Field.Root>
                </Sheet.Panel>
                <Sheet.Footer>
                  <Sheet.Close render={<Button variant="ghost" />}>Cancel</Sheet.Close>
                  <Button type="submit">Save</Button>
                </Sheet.Footer>
              </Form>
            </Sheet.Popup>
          </Sheet.Root>

          <Sheet.Root>
            <Sheet.Trigger render={<Button />}>Open Sheet</Sheet.Trigger>
            <Sheet.Popup inset>
              <Form className="h-full gap-0">
                <Sheet.Header>
                  <Sheet.Title>Edit profile</Sheet.Title>
                  <Sheet.Description>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel className="grid gap-4">
                  <Field.Root>
                    <Field.Label>Name</Field.Label>
                    <Input defaultValue="Margaret Welsh" type="text" />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Username</Field.Label>
                    <Input defaultValue="@maggie.welsh" type="text" />
                  </Field.Root>
                </Sheet.Panel>
                <Sheet.Footer>
                  <Sheet.Close render={<Button variant="ghost" />}>Cancel</Sheet.Close>
                  <Button type="submit">Save</Button>
                </Sheet.Footer>
              </Form>
            </Sheet.Popup>
          </Sheet.Root>

          <div className="flex flex-wrap gap-2">
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Right
              </Sheet.Trigger>
              <Sheet.Popup showCloseButton={false}>
                <Sheet.Header>
                  <Sheet.Title>Right</Sheet.Title>
                  <Sheet.Description>Right side of the screen.</Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </Sheet.Panel>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Left
              </Sheet.Trigger>
              <Sheet.Popup showCloseButton={false} side="left">
                <Sheet.Header>
                  <Sheet.Title>Left</Sheet.Title>
                  <Sheet.Description>Left side of the screen.</Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </Sheet.Panel>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Top
              </Sheet.Trigger>
              <Sheet.Popup showCloseButton={false} side="top">
                <Sheet.Header>
                  <Sheet.Title>Top</Sheet.Title>
                  <Sheet.Description>Top of the screen.</Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </Sheet.Panel>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Bottom
              </Sheet.Trigger>
              <Sheet.Popup showCloseButton={false} side="bottom">
                <Sheet.Header>
                  <Sheet.Title>Bottom</Sheet.Title>
                  <Sheet.Description>Bottom of the screen.</Sheet.Description>
                </Sheet.Header>
                <Sheet.Panel>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </Sheet.Panel>
              </Sheet.Popup>
            </Sheet.Root>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Slider.Root defaultValue={50} />

          <Slider.Root defaultValue={50}>
            <div className="mb-2 flex items-center justify-between gap-1">
              <Label className="font-medium text-sm">Opacity</Label>
              <Slider.Value />
            </div>
          </Slider.Root>

          <Slider.Root defaultValue={[25, 75]} />

          <Slider.Root defaultValue={50} orientation="vertical" />
        </div>
      </Section>

      <Section>
        <div className="flex w-64 flex-col gap-4">
          <Label>
            <Switch />
            Marketing emails
          </Label>

          <Field.Root render={<Field.Label />} orientation="horizontal">
            <Switch defaultChecked />

            <Field.Content>
              <Text size="sm" weight="plus" variant="contrast" leading="sm">
                Marketing emails
              </Text>

              <Field.Description size="xs">
                By enabling marketing emails, you agree to receive emails.
              </Field.Description>
            </Field.Content>
          </Field.Root>

          <Field.Root render={<Field.Label />} orientation="horizontal" variant="card">
            <Switch defaultChecked />

            <Field.Content>
              <Text size="sm" weight="plus" variant="contrast" leading="sm">
                Marketing emails
              </Text>

              <Field.Description size="xs">
                By enabling marketing emails, you agree to receive emails.
              </Field.Description>
            </Field.Content>
          </Field.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Tabs.Root defaultValue="tab-1">
            <Tabs.List>
              <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
              <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
              <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="tab-1">
              <Text size="xs" className="p-4 text-center">
                Tab 1 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-2">
              <Text size="xs" className="p-4 text-center">
                Tab 2 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-3">
              <Text size="xs" className="p-4 text-center">
                Tab 3 content
              </Text>
            </Tabs.Panel>
          </Tabs.Root>

          <Tabs.Root defaultValue="tab-1">
            <Tabs.List variant="underline">
              <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
              <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
              <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="tab-1">
              <Text size="xs" className="p-4 text-center">
                Tab 1 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-2">
              <Text size="xs" className="p-4 text-center">
                Tab 2 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-3">
              <Text size="xs" className="p-4 text-center">
                Tab 3 content
              </Text>
            </Tabs.Panel>
          </Tabs.Root>

          <Tabs.Root defaultValue="tab-1" orientation="vertical">
            <Tabs.List>
              <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
              <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
              <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="tab-1">
              <Text size="xs" className="p-4 text-center">
                Tab 1 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-2">
              <Text size="xs" className="p-4 text-center">
                Tab 2 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-3">
              <Text size="xs" className="p-4 text-center">
                Tab 3 content
              </Text>
            </Tabs.Panel>
          </Tabs.Root>

          <Tabs.Root defaultValue="tab-1" orientation="vertical">
            <Tabs.List variant="underline">
              <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
              <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
              <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="tab-1">
              <Text size="xs" className="p-4 text-center">
                Tab 1 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-2">
              <Text size="xs" className="p-4 text-center">
                Tab 2 content
              </Text>
            </Tabs.Panel>
            <Tabs.Panel value="tab-3">
              <Text size="xs" className="p-4 text-center">
                Tab 3 content
              </Text>
            </Tabs.Panel>
          </Tabs.Root>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Textarea placeholder="Type your message here" size="sm" />
          <Textarea placeholder="Type your message here" />
          <Textarea placeholder="Type your message here" size="lg" />
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Button
            onClick={() => {
              Toast.manager.add({
                description: "Monday, January 3rd at 6:00pm",
                title: "Event has been created",
              });
            }}
          >
            Default Toast
          </Button>

          <Button
            onClick={() => {
              Toast.manager.add({
                description: "Your changes have been saved.",
                title: "Success!",
                type: Toast.type.success,
              });
            }}
          >
            Success Toast
          </Button>
          <Button
            onClick={() => {
              Toast.manager.add({
                description: "There was a problem with your request.",
                title: "Uh oh! Something went wrong.",
                type: Toast.type.error,
              });
            }}
          >
            Error Toast
          </Button>
          <Button
            onClick={() => {
              Toast.manager.add({
                description: "You can add components to your app using the cli.",
                title: "Heads up!",
                type: Toast.type.info,
              });
            }}
          >
            Info Toast
          </Button>
          <Button
            onClick={() => {
              Toast.manager.add({
                description: "Your session is about to expire.",
                title: "Warning!",
                type: Toast.type.warning,
              });
            }}
          >
            Warning Toast
          </Button>

          <Button
            onClick={() => {
              Toast.manager.add({
                description: "Please wait while we process your request.",
                title: "Loading…",
                type: Toast.type.loading,
              });
            }}
          >
            Loading Toast
          </Button>

          <Button
            onClick={() => {
              const id = Toast.manager.add({
                actionProps: {
                  children: "Undo",
                  onClick: () => {
                    Toast.manager.close(id);
                    Toast.manager.add({
                      description: "The action has been reverted.",
                      title: "Action undone",
                      type: Toast.type.info,
                    });
                  },
                },
                description: "You can undo this action.",
                timeout: 1000000,
                title: "Action performed",
                type: "success",
              });
            }}
          >
            Perform Action
          </Button>

          <Button
            onClick={() => {
              Toast.manager.promise(
                new Promise<string>((resolve, reject) => {
                  const shouldSucceed = Math.random() > 0.3;
                  setTimeout(() => {
                    if (shouldSucceed) {
                      resolve("Data loaded successfully");
                    } else {
                      reject(new Error("Failed to load data"));
                    }
                  }, 2000);
                }),
                {
                  error: () => ({
                    description: "Please try again.",
                    title: "Something went wrong",
                  }),
                  loading: {
                    description: "The promise is loading.",
                    title: "Loading…",
                  },
                  success: (data: string) => ({
                    description: `Success: ${data}`,
                    title: "This is a success toast!",
                  }),
                },
              );
            }}
          >
            Run Promise
          </Button>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <CopyButton />

          <SubmitButton />
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <HStack>
            <Toggle.Item>Toggle</Toggle.Item>
            <Toggle.Item variant="outline">Toggle</Toggle.Item>

            <Toggle.Item aria-label="Toggle bold" variant="outline">
              <Bold />
            </Toggle.Item>
          </HStack>

          <HStack>
            <Toggle.Item size="sm" variant="outline">
              Toggle
            </Toggle.Item>

            <Toggle.Item size="md" variant="outline">
              Toggle
            </Toggle.Item>

            <Toggle.Item size="lg" variant="outline">
              Toggle
            </Toggle.Item>
          </HStack>

          <div className="flex items-center gap-1">
            <Toggle.Item aria-label="Toggle bold" variant="outline">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" variant="outline">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" variant="outline">
              <Underline />
            </Toggle.Item>
          </div>

          <Toggle.Group defaultValue={["bold"]}>
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]} multiple>
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]} size="sm">
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]}>
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]} size="lg">
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>
            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]} variant="outline">
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>

            <Toggle.Separator />

            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>

            <Toggle.Separator />

            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>

          <Toggle.Group defaultValue={["bold"]} variant="outline" orientation="vertical">
            <Toggle.Item aria-label="Toggle bold" value="bold">
              <Bold />
            </Toggle.Item>

            <Toggle.Separator />

            <Toggle.Item aria-label="Toggle italic" value="italic">
              <Italic />
            </Toggle.Item>

            <Toggle.Separator />

            <Toggle.Item aria-label="Toggle underline" value="underline">
              <Underline />
            </Toggle.Item>
          </Toggle.Group>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Tooltip.Provider>
            <Toolbar.Root>
              <Toggle.Group
                className="border-none p-0"
                orientation="horizontal"
                defaultValue={["left"]}
              >
                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Toolbar.Button
                        aria-label="Align left"
                        render={<Toggle.Item value="left" />}
                      >
                        <AlignLeft />
                      </Toolbar.Button>
                    }
                  />
                  <Tooltip.Popup sideOffset={8}>Align left</Tooltip.Popup>
                </Tooltip.Root>

                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Toolbar.Button
                        aria-label="Align center"
                        render={<Toggle.Item aria-label="Toggle center" value="center" />}
                      >
                        <AlignCenter />
                      </Toolbar.Button>
                    }
                  />
                  <Tooltip.Popup sideOffset={8}>Align center</Tooltip.Popup>
                </Tooltip.Root>

                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Toolbar.Button
                        aria-label="Align right"
                        render={<Toggle.Item aria-label="Toggle right" value="right" />}
                      >
                        <AlignRight />
                      </Toolbar.Button>
                    }
                  />
                  <Tooltip.Popup sideOffset={8}>Align right</Tooltip.Popup>
                </Tooltip.Root>
              </Toggle.Group>
              <Toolbar.Separator />

              <Toolbar.Group>
                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Toolbar.Button
                        aria-label="Format as currency"
                        render={<Button square variant="ghost" />}
                      >
                        <DollarSign />
                      </Toolbar.Button>
                    }
                  />
                  <Tooltip.Popup sideOffset={8}>Format as currency</Tooltip.Popup>
                </Tooltip.Root>

                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Toolbar.Button
                        aria-label="Format as percent"
                        render={<Button square variant="ghost" />}
                      >
                        <Percent />
                      </Toolbar.Button>
                    }
                  />
                  <Tooltip.Popup sideOffset={8}>Format as percent</Tooltip.Popup>
                </Tooltip.Root>
              </Toolbar.Group>

              <Toolbar.Separator />

              <Toolbar.Group>
                <Select.Root defaultValue="helvetica" items={fonts}>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={
                            <Select.Trigger size="sm">
                              <Select.Value />
                            </Select.Trigger>
                          }
                        />
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Select a different font</Tooltip.Popup>
                  </Tooltip.Root>
                  <Select.Popup>
                    {fonts.map(({ label, value }) => (
                      <Select.Item key={value} value={value}>
                        {label}
                      </Select.Item>
                    ))}
                  </Select.Popup>
                </Select.Root>
              </Toolbar.Group>
              <Toolbar.Separator />
              <Toolbar.Group>
                <Toolbar.Button render={<Button />}>Save</Toolbar.Button>
              </Toolbar.Group>
            </Toolbar.Root>
          </Tooltip.Provider>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4">
          <Toggle.Group
            className="border-none p-0"
            orientation="horizontal"
            defaultValue={["left"]}
          >
            <Tooltip.Root>
              <Tooltip.Trigger
                render={<Toggle.Item aria-label="Align left" value="left" />}
              >
                <AlignLeft />
              </Tooltip.Trigger>
              <Tooltip.Popup sideOffset={8}>Align left</Tooltip.Popup>
            </Tooltip.Root>
            <Tooltip.Root>
              <Tooltip.Trigger
                render={<Toggle.Item aria-label="Align center" value="center" />}
              >
                <AlignCenter />
              </Tooltip.Trigger>
              <Tooltip.Popup sideOffset={8}>Align center</Tooltip.Popup>
            </Tooltip.Root>
            <Tooltip.Root>
              <Tooltip.Trigger
                render={<Toggle.Item aria-label="Align right" value="right" />}
              >
                <AlignRight />
              </Tooltip.Trigger>
              <Tooltip.Popup sideOffset={8}>Align right</Tooltip.Popup>
            </Tooltip.Root>
          </Toggle.Group>

          <AnimatedTooltip />
        </div>
      </Section>
    </div>
  );
}

const tooltipHandle = Tooltip.createHandle<React.ReactNode>();
function AnimatedTooltip() {
  return (
    <Tooltip.Provider>
      <Toggle.Group defaultValue={["bold"]}>
        <Tooltip.Trigger
          className="after:absolute after:left-full after:h-full after:w-1"
          handle={tooltipHandle}
          payload={<span>Make text bold</span>}
          render={<Toggle.Item aria-label="Toggle bold" value="bold" />}
        >
          <Bold />
        </Tooltip.Trigger>

        <Tooltip.Trigger
          className="after:absolute after:left-full after:h-full after:w-1"
          handle={tooltipHandle}
          payload={<span>Apply italic formatting to text</span>}
          render={<Toggle.Item aria-label="Toggle italic" value="italic" />}
        >
          <Italic />
        </Tooltip.Trigger>

        <Tooltip.Trigger
          className="after:absolute after:left-full after:h-full after:w-1"
          handle={tooltipHandle}
          payload={<span>Underline text</span>}
          render={<Toggle.Item aria-label="Toggle underline" value="underline" />}
        >
          <Underline />
        </Tooltip.Trigger>
      </Toggle.Group>

      <Tooltip.Root handle={tooltipHandle}>
        {({ payload }) => <Tooltip.Popup>{payload}</Tooltip.Popup>}
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

function CopyButton() {
  const copyButtonRef = React.useRef<HTMLButtonElement>(null);
  const [isCopied, setIsCopied] = React.useState(false);

  const onCopy = () => {
    if (!copyButtonRef.current) {
      return;
    }

    setIsCopied(true);
    Toast.anchored.addTooltip({
      positionerProps: { anchor: copyButtonRef.current },
      timeout: 2000,
      title: "Copied",
      onClose: () => setIsCopied(false),
    });
  };

  return (
    <Button
      aria-label="Copy link"
      onClick={onCopy}
      ref={copyButtonRef}
      square
      variant="outline"
    >
      {isCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </Button>
  );
}

function SubmitButton() {
  const submitRef = React.useRef<HTMLButtonElement>(null);
  const toastIdRef = React.useRef<string | null>(null);

  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = () => {
    if (!submitRef.current || isPending) {
      return;
    }

    if (toastIdRef.current) {
      Toast.anchored.close(toastIdRef.current);
      toastIdRef.current = null;
    }

    return startTransition(async () => {
      try {
        await sleep(2000);
        throw new Error("The server is not responding. Please try again later.");
      } catch (error) {
        toastIdRef.current = Toast.anchored.add({
          type: Toast.type.error,
          title: "Error submitting form",
          description: Error.isError(error) ? error.message : "Unknown error",
          positionerProps: { anchor: submitRef.current },
        });
      }
    });
  };

  return (
    <Button disabled={isPending} onClick={handleSubmit} ref={submitRef}>
      {isPending ? (
        <>
          <Spinner />
          Submitting…
        </>
      ) : (
        "Submit"
      )}
    </Button>
  );
}

const fonts = [
  { label: "Helvetica", value: "helvetica" },
  { label: "Arial", value: "arial" },
  { label: "Times New Roman", value: "times-new-roman" },
];

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Strawberry", value: "strawberry" },
  { label: "Mango", value: "mango" },
  { label: "Pineapple", value: "pineapple" },
  { label: "Kiwi", value: "kiwi" },
  { label: "Peach", value: "peach" },
  { label: "Pear", value: "pear" },
];

const groupedTags = [
  {
    value: "Status",
    items: [
      { group: "Status", id: "s-open", label: "Open" },
      { group: "Status", id: "s-in-progress", label: "In progress" },
      { group: "Status", id: "s-blocked", label: "Blocked" },
      { group: "Status", id: "s-resolved", label: "Resolved" },
      { group: "Status", id: "s-closed", label: "Closed" },
    ],
  },
  {
    value: "Priority",
    items: [
      { group: "Priority", id: "p-low", label: "Low" },
      { group: "Priority", id: "p-medium", label: "Medium" },
      { group: "Priority", id: "p-high", label: "High" },
      { group: "Priority", id: "p-urgent", label: "Urgent" },
    ],
  },
  {
    value: "Team",
    items: [
      { group: "Team", id: "t-design", label: "Design" },
      { group: "Team", id: "t-frontend", label: "Frontend" },
      { group: "Team", id: "t-backend", label: "Backend" },
      { group: "Team", id: "t-devops", label: "DevOps" },
      { group: "Team", id: "t-qa", label: "QA" },
      { group: "Team", id: "t-mobile", label: "Mobile" },
      { group: "Team", id: "t-data", label: "Data" },
      { group: "Team", id: "t-security", label: "Security" },
      { group: "Team", id: "t-platform", label: "Platform" },
      { group: "Team", id: "t-infra", label: "Infrastructure" },
      { group: "Team", id: "t-product", label: "Product" },
      { group: "Team", id: "t-marketing", label: "Marketing" },
      { group: "Team", id: "t-sales", label: "Sales" },
      { group: "Team", id: "t-support", label: "Support" },
      { group: "Team", id: "t-research", label: "Research" },
      { group: "Team", id: "t-content", label: "Content" },
      { group: "Team", id: "t-analytics", label: "Analytics" },
      { group: "Team", id: "t-operations", label: "Operations" },
      { group: "Team", id: "t-finance", label: "Finance" },
      { group: "Team", id: "t-hr", label: "HR" },
      { group: "Team", id: "t-legal", label: "Legal" },
      { group: "Team", id: "t-growth", label: "Growth" },
      { group: "Team", id: "t-partner", label: "Partner" },
      { group: "Team", id: "t-community", label: "Community" },
      { group: "Team", id: "t-docs", label: "Docs" },
      { group: "Team", id: "t-l10n", label: "Localization" },
      { group: "Team", id: "t-a11y", label: "Accessibility" },
      { group: "Team", id: "t-sre", label: "SRE" },
      { group: "Team", id: "t-release", label: "Release" },
      { group: "Team", id: "t-architecture", label: "Architecture" },
      { group: "Team", id: "t-ux", label: "UX" },
      { group: "Team", id: "t-ui", label: "UI" },
      { group: "Team", id: "t-management", label: "Management" },
    ],
  },
];

const placeholder = [{ label: "Select framework", value: null }];

const frontend = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Astro", value: "astro" },
];

const backend = [
  { label: "Express", value: "express" },
  { label: "NestJS", value: "nestjs" },
  { label: "Fastify", value: "fastify" },
  { label: "Django", value: "django" },
  { label: "Flask", value: "flask" },
  { label: "Rails", value: "rails" },
];

const languages = {
  cpp: "C++",
  csharp: "C#",
  go: "Go",
  java: "Java",
  javascript: "JavaScript",
  php: "PHP",
  python: "Python",
  rust: "Rust",
  swift: "Swift",
  typescript: "TypeScript",
};
