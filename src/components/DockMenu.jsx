import React, { useState } from "react";
import { Dock } from "primereact/dock";
import { RadioButton } from "primereact/radiobutton";
import "./DockDemo.css";

export default function DockMenu() {
  const [position, setPosition] = useState("bottom");

  const items = [
    {
      label: "Github",
      icon: () => (
        <img
          alt="Github"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/44db750b-37f8-4da4-b83f-2e1af308a23f"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://github.com/GowthamXeno/", "_blank");
      },
    },
    {
      label: "Instagram",
      icon: () => (
        <img
          alt="Instagram"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/7cf7a97b-549b-4b33-8382-d1c43a664a42"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://www.instagram.com/", "_blank");
      },
    },
    {
      label: "Gmeet",
      icon: () => (
        <img
          alt="Gmeet"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/1fa1a504-f81c-4f8e-a458-6a5283a546ce"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://meet.google.com/", "_blank");
      },
    },
    {
      label: "Linkedin",
      icon: () => (
        <img
          alt="Linkedin"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/55a300a5-1e65-46a7-852c-f69a361d24e5"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://www.linkedin.com/feed/", "_blank");
      },
    },
    {
      label: "Gmail",
      icon: () => (
        <img
          alt="Gmail"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/1cb211a1-8fd1-4153-8dab-de59c66c4e84"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://mail.google.com/mail/u/0/", "_blank");
      },
    },
    {
      label: "Youtube",
      icon: () => (
        <img
          alt="Youtube"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/23ddd3cf-492f-41c6-bd9f-2a1c50a51341"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://www.youtube.com/", "_blank");
      },
    },
    {
      label: "Spider",
      icon: () => (
        <img
          alt="Spider"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/43933d44-615d-4ba0-b888-e03c2031c3a6"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://testfreshers.qspiders.com/", "_blank");
      },
    },
    {
      label: "ChatGpt",
      icon: () => (
        <img
          alt="ChatGpt"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/a172794e-45f4-462e-bcd8-f4106093f1a7"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://chatgpt.com/", "_blank");
      },
    },
    {
      label: "Gemini",
      icon: () => (
        <img
          alt="Gemini"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/e2a2e639-2031-48f2-9b84-6790cdecbc20"
          width="100%"
        />
      ),
      command: () => {
        window.open("https://gemini.google.com/app", "_blank");
      },
    },
    // {
    //   label: "VLC player",
    //   icon: () => (
    //     <img
    //       alt="VLC player"
    //       src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/2aa697cd-d871-4b0c-9c8b-bf3f57b55a50"
    //       width="100%"
    //     />
    //   ),
    //   command: () => {
    //     window.open("vlcplayer://");
    //   },
    // },
    // {
    //   label: "File Explorer",
    //   icon: () => (
    //     <img
    //       alt="File Explorer"
    //       src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/3babec42-03d5-425c-896e-468f5533c3ad"
    //       width="100%"
    //     />
    //   ),
    //   command: () => {
    //     window.open("C://", "_blank");
    //   },
    // },
    {
      label: "VS Code",
      icon: () => (
        <img
          alt="VS Code"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/15a0e8ad-cdb9-4f98-bc1b-e774ac3f59ba"
          width="100%"
        />
      ),
      command: () => {
        window.open("vscode://");
      },
    },
    {
      label: "Whatsapp",
      icon: () => (
        <img
          alt="Whatsapp"
          src="https://github.com/GowthamXeno/GowthamXeno/assets/101506428/a6bf1da9-4935-47b2-a5d1-0eeb8691d06c"
          width="100%"
        />
      ),
      command: () => {
        window.open("whatsapp://");
      },
    },
    // {
    //   label: "Whatsapp",
    //   icon: () => <img alt="Whatsapp" src="" width="100%" />,
    //   command: () => {
    //     window.open("whatsapp://");
    //   },
    // },
  ];

  
  return (
    <div className="card dock-demo">
      
      <div
        className="dock-window"

      >
        <Dock model={items} position={position} />
      </div>
    </div>
  );
}