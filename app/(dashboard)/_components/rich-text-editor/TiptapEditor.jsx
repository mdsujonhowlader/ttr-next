"use client";

import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useState } from "react";
import MenuBar from "./MenuBar";

export default function TiptapEditor({
  initialContent = "",
  onContentChange,
  editorRef,
}) {
  const [, setForceUpdate] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4],
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight,
      Image,
    ],
    immediatelyRender: false,
    content: initialContent,
    editorProps: {
      attributes: {
        class:
          "prose dark:prose-invert prose-sm sm:prose-base max-w-none p-4 focus:outline-none min-h-56",
      },
    },
    onUpdate: ({ editor: instance }) => {
      if (typeof onContentChange === "function") {
        onContentChange(instance.getHTML());
      }
      setForceUpdate(Date.now());
    },
  });

  useEffect(() => {
    if (editorRef) editorRef.current = editor;
  }, [editor, editorRef]);

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        borderColor: "var(--border-strong)",
        background: "color-mix(in oklab, var(--muted) 45%, var(--card))",
      }}
    >
      <MenuBar editor={editor} />
      <div className="max-h-80 min-h-56 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
