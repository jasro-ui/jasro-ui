import type { Framework } from "@/pages/docs/platform/frameworks.ts";

/** HTML берётся из живого примера, поэтому здесь его нет. */
export type Samples = Record<Exclude<Framework, "HTML">, string>;

const indent = (code: string, spaces: number) => code.replace(/^(?=.)/gm, " ".repeat(spaces));

/** Разметка для веба почти одна, отличаются импорт и имя атрибута class. */
function web(name: string, markup: string) {
  const file = `@/components/ui/${name.toLowerCase()}`;
  // Свои теги для Angular и веб-компонентов: <jasro-button>…</jasro-button>
  const tag = `jasro-${name.toLowerCase()}`;
  const tags = markup
    .replaceAll(`<${name}`, `<${tag}`)
    .replaceAll(`</${name}>`, `</${tag}>`)
    .replaceAll(" />", `></${tag}>`);
  return {
    React: `import { ${name} } from "${file}";

export default function Example() {
  return (
${indent(markup.replaceAll("class=", "className="), 4)}
  );
}`,
    Vue: `<script setup>
import ${name} from "${file}.vue";
</script>

<template>
${indent(markup, 2)}
</template>`,
    Svelte: `<script>
  import ${name} from "${file}.svelte";
</script>

${markup}`,
    Angular: `import { Component } from "@angular/core";

import { ${name} } from "${file}";

@Component({
  selector: "app-example",
  imports: [${name}],
  template: \`
${indent(tags, 4)}
  \`,
})
export class Example {}`,
    Solid: `import { ${name} } from "${file}";

export default function Example() {
  return (
${indent(markup, 4)}
  );
}`,
    Astro: `---
import ${name} from "${file}.astro";
---

${markup}`,
    Lit: `<script type="module">
  import "${file}";
</script>

${tags}`,
  };
}

/** Кнопки или метки в ряд. У WPF нет Spacing, поэтому там отступ задаёт сам элемент. */
function xamlRow(name: string, first: string, second: string, third?: string) {
  const row = (open: string, close: string, text: string, margin = "") =>
    `<${open}>
  <jasro:${name} ${text}="${first}" />
  <jasro:${name} ${text}="${second}" Variant="Soft"${margin} />${third ? `\n  <jasro:${name} ${text}="${third}" Variant="Outline"${margin} />` : ""}
</${close}>`;
  const stack = row(`StackPanel Orientation="Horizontal" Spacing="8"`, "StackPanel", "Content");
  return {
    "C# WPF": row(
      `StackPanel Orientation="Horizontal"`,
      "StackPanel",
      "Content",
      ` Margin="8,0,0,0"`,
    ),
    "C# WinUI": stack,
    "C# Avalonia": stack,
    ".NET MAUI": row(`HorizontalStackLayout Spacing="8"`, "HorizontalStackLayout", "Text"),
  };
}

const xamlField = `<jasro:Input
  Label="Email"
  Placeholder="you@example.com"
  Text="{Binding Email}" />`;

const xamlInput = {
  "C# WPF": xamlField,
  "C# WinUI": xamlField.replace("{Binding Email}", "{x:Bind Email, Mode=TwoWay}"),
  "C# Avalonia": xamlField,
  ".NET MAUI": xamlField.replace(" />", `\n  Keyboard="Email" />`),
};

const native = (name: string, imports: string, markup: string) =>
  `import { ${imports} } from "react-native";

import { ${name} } from "@/components/ui/${name.toLowerCase()}";

export default function Example() {
  return (
${indent(markup, 4)}
  );
}`;

export const buttonSamples: Samples = {
  ...web(
    "Button",
    `<div class="flex flex-wrap gap-2">
  <Button>Publish</Button>
  <Button variant="soft">Save draft</Button>
</div>`,
  ),
  "C++ Qt": `#include <jasro/button.h>

auto *row = new QHBoxLayout(this);
row->addWidget(new jasro::Button("Publish"));
row->addWidget(new jasro::Button("Save draft", jasro::Variant::Soft));`,
  "React Native": native(
    "Button",
    "View",
    `<View style={{ flexDirection: "row", gap: 8 }}>
  <Button>Publish</Button>
  <Button variant="soft">Save draft</Button>
</View>`,
  ),
  Flutter: `import 'package:jasro/jasro.dart';

Row(
  spacing: 8,
  children: [
    JasroButton(label: 'Publish', onPressed: publish),
    JasroButton(
      label: 'Save draft',
      variant: JasroVariant.soft,
      onPressed: saveDraft,
    ),
  ],
)`,
  SwiftUI: `import Jasro

HStack(spacing: 8) {
    JasroButton("Publish") { publish() }
    JasroButton("Save draft", variant: .soft) { saveDraft() }
}`,
  Compose: `import dev.jasro.ui.JasroButton
import dev.jasro.ui.JasroVariant

Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
    JasroButton("Publish", onClick = ::publish)
    JasroButton("Save draft", variant = JasroVariant.Soft, onClick = ::saveDraft)
}`,
  ...xamlRow("Button", "Publish", "Save draft"),
  "C++ ImGui": `#include <jasro/imgui.h>

if (jasro::Button("Publish")) publish();
ImGui::SameLine();
if (jasro::Button("Save draft", jasro::Variant::Soft)) saveDraft();`,
  "Java JavaFX": `import com.jasro.ui.JasroButton;
import com.jasro.ui.Variant;

var row = new HBox(8,
    new JasroButton("Publish"),
    new JasroButton("Save draft", Variant.SOFT));`,
  "Python PySide": `from jasro import Button

row = QHBoxLayout(self)
row.addWidget(Button("Publish"))
row.addWidget(Button("Save draft", variant="soft"))`,
  "Rust egui": `use jasro::{Button, Variant};

ui.horizontal(|ui| {
    ui.add(Button::new("Publish"));
    ui.add(Button::new("Save draft").variant(Variant::Soft));
});`,
  UIKit: `import Jasro

let publish = JasroButton(title: "Publish")
let draft = JasroButton(title: "Save draft", variant: .soft)

let row = UIStackView(arrangedSubviews: [publish, draft])
row.spacing = 8`,
  "Android XML": `<LinearLayout
    android:layout_width="wrap_content"
    android:layout_height="wrap_content">

    <dev.jasro.ui.JasroButton
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Publish" />

    <dev.jasro.ui.JasroButton
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:text="Save draft"
        app:variant="soft" />
</LinearLayout>`,
};

export const inputSamples: Samples = {
  ...web(
    "Input",
    `<label class="grid w-full max-w-sm gap-2 text-sm font-medium">
  Email
  <Input type="email" placeholder="you@example.com" />
</label>`,
  ),
  "C++ Qt": `#include <jasro/input.h>

auto *email = new jasro::Input;
email->setPlaceholderText("you@example.com");

auto *form = new QFormLayout(this);
form->addRow("Email", email);`,
  "React Native": native(
    "Input",
    "Text, View",
    `<View style={{ gap: 8 }}>
  <Text>Email</Text>
  <Input keyboardType="email-address" placeholder="you@example.com" />
</View>`,
  ),
  Flutter: `import 'package:jasro/jasro.dart';

JasroInput(
  label: 'Email',
  placeholder: 'you@example.com',
  keyboardType: TextInputType.emailAddress,
)`,
  SwiftUI: `import Jasro

JasroInput("Email", text: $email, placeholder: "you@example.com")
    .keyboardType(.emailAddress)`,
  Compose: `import dev.jasro.ui.JasroInput

JasroInput(
    label = "Email",
    value = email,
    onValueChange = { email = it },
    placeholder = "you@example.com",
)`,
  ...xamlInput,
  "C++ ImGui": `#include <jasro/imgui.h>

static char email[128] = "";

ImGui::TextUnformatted("Email");
jasro::Input("##email", "you@example.com", email, sizeof(email));`,
  "Java JavaFX": `import com.jasro.ui.JasroInput;

var email = new JasroInput();
email.setPromptText("you@example.com");

var field = new VBox(8, new Label("Email"), email);`,
  "Python PySide": `from jasro import Input

email = Input(placeholder="you@example.com")

form = QFormLayout(self)
form.addRow("Email", email)`,
  "Rust egui": `use jasro::Input;

ui.label("Email");
ui.add(Input::new(&mut self.email).hint_text("you@example.com"));`,
  UIKit: `import Jasro

let email = JasroInput(label: "Email")
email.placeholder = "you@example.com"
email.keyboardType = .emailAddress`,
  "Android XML": `<dev.jasro.ui.JasroInput
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="you@example.com"
    android:inputType="textEmailAddress"
    app:label="Email" />`,
};

export const badgeSamples: Samples = {
  ...web(
    "Badge",
    `<div class="flex flex-wrap gap-2">
  <Badge>New</Badge>
  <Badge variant="soft">Draft</Badge>
  <Badge variant="outline">v0.2</Badge>
</div>`,
  ),
  "C++ Qt": `#include <jasro/badge.h>

auto *row = new QHBoxLayout(this);
row->addWidget(new jasro::Badge("New"));
row->addWidget(new jasro::Badge("Draft", jasro::Variant::Soft));
row->addWidget(new jasro::Badge("v0.2", jasro::Variant::Outline));`,
  "React Native": native(
    "Badge",
    "View",
    `<View style={{ flexDirection: "row", gap: 8 }}>
  <Badge>New</Badge>
  <Badge variant="soft">Draft</Badge>
  <Badge variant="outline">v0.2</Badge>
</View>`,
  ),
  Flutter: `import 'package:jasro/jasro.dart';

Row(
  spacing: 8,
  children: [
    JasroBadge('New'),
    JasroBadge('Draft', variant: JasroVariant.soft),
    JasroBadge('v0.2', variant: JasroVariant.outline),
  ],
)`,
  SwiftUI: `import Jasro

HStack(spacing: 8) {
    JasroBadge("New")
    JasroBadge("Draft", variant: .soft)
    JasroBadge("v0.2", variant: .outline)
}`,
  Compose: `import dev.jasro.ui.JasroBadge
import dev.jasro.ui.JasroVariant

Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
    JasroBadge("New")
    JasroBadge("Draft", variant = JasroVariant.Soft)
    JasroBadge("v0.2", variant = JasroVariant.Outline)
}`,
  ...xamlRow("Badge", "New", "Draft", "v0.2"),
  "C++ ImGui": `#include <jasro/imgui.h>

jasro::Badge("New");
ImGui::SameLine();
jasro::Badge("Draft", jasro::Variant::Soft);
ImGui::SameLine();
jasro::Badge("v0.2", jasro::Variant::Outline);`,
  "Java JavaFX": `import com.jasro.ui.JasroBadge;
import com.jasro.ui.Variant;

var row = new HBox(8,
    new JasroBadge("New"),
    new JasroBadge("Draft", Variant.SOFT),
    new JasroBadge("v0.2", Variant.OUTLINE));`,
  "Python PySide": `from jasro import Badge

row = QHBoxLayout(self)
row.addWidget(Badge("New"))
row.addWidget(Badge("Draft", variant="soft"))
row.addWidget(Badge("v0.2", variant="outline"))`,
  "Rust egui": `use jasro::{Badge, Variant};

ui.horizontal(|ui| {
    ui.add(Badge::new("New"));
    ui.add(Badge::new("Draft").variant(Variant::Soft));
    ui.add(Badge::new("v0.2").variant(Variant::Outline));
});`,
  UIKit: `import Jasro

let new = JasroBadge(text: "New")
let draft = JasroBadge(text: "Draft", variant: .soft)
let version = JasroBadge(text: "v0.2", variant: .outline)

let row = UIStackView(arrangedSubviews: [new, draft, version])
row.spacing = 8`,
  "Android XML": `<LinearLayout
    android:layout_width="wrap_content"
    android:layout_height="wrap_content">

    <dev.jasro.ui.JasroBadge
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="New" />

    <dev.jasro.ui.JasroBadge
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:text="Draft"
        app:variant="soft" />

    <dev.jasro.ui.JasroBadge
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:text="v0.2"
        app:variant="outline" />
</LinearLayout>`,
};
