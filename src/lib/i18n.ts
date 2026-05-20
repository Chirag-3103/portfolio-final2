export type Lang = "en" | "hi";

type Dict = {
  nav: { about: string; skills: string; projects: string; experience: string; contact: string };
  hero: { eyebrow: string; tagline: string; intro: string; viewWork: string; contact: string };
  about: { title: string; body: string };
  skills: { title: string; programming: string; web: string; tools: string };
  projects: { title: string; items: ReadonlyArray<{ name: string; desc: string }> };
  experience: { title: string; role: string; company: string; points: ReadonlyArray<string> };
  resume: { title: string; desc: string; download: string };
  contact: { title: string; desc: string; name: string; email: string; message: string; send: string; sent: string };
  footer: { rights: string };
  loading: string;
};

export const translations = {
  en: {
    nav: { about: "About", skills: "Skills", projects: "Projects", experience: "Experience", contact: "Contact" },
    hero: {
      eyebrow: "Portfolio",
      tagline: "Computer Science Student & Aspiring Full Stack Developer",
      intro: "Passionate about building modern, user-friendly web applications and exploring scalable solutions in full-stack development.",
      viewWork: "View Work",
      contact: "Contact",
    },
    about: {
      title: "About",
      body: "BSc Computer Science student at Aloysius College with a strong interest in UI/UX and full-stack development. Focused on modern web technologies and clean, considered design.",
    },
    skills: {
      title: "Skills",
      programming: "Programming",
      web: "Web Technologies",
      tools: "Tools & Concepts",
    },
    projects: {
      title: "Selected Work",
      items: [
        { name: "Portfolio Website", desc: "A modern UI showcasing skills and projects." },
        { name: "Live Clock with Dynamic Background", desc: "Real-time interactive web app with theme changes." },
        { name: "Profile Card Webpage", desc: "Clean UI component for user profiles." },
      ],
    },
    experience: {
      title: "Experience",
      role: "Full Stack Web Development Intern",
      company: "Zephyr Technologies",
      points: [
        "Worked on both frontend and backend development",
        "Built responsive web applications",
        "Improved debugging and real-world problem-solving skills",
      ],
    },
    resume: {
      title: "Resume",
      desc: "A concise overview of education, experience and skills.",
      download: "Download Resume",
    },
    contact: {
      title: "Get in touch",
      desc: "Open to internships, collaborations and conversations.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      sent: "Thanks — I'll get back to you soon.",
    },
    footer: { rights: "All rights reserved." },
    loading: "Loading",
  },
  hi: {
    nav: { about: "परिचय", skills: "कौशल", projects: "प्रोजेक्ट्स", experience: "अनुभव", contact: "संपर्क" },
    hero: {
      eyebrow: "पोर्टफोलियो",
      tagline: "कंप्यूटर साइंस छात्र और भावी फुल स्टैक डेवलपर",
      intro: "आधुनिक, उपयोगकर्ता-अनुकूल वेब एप्लिकेशन बनाने और फुल-स्टैक डेवलपमेंट में स्केलेबल समाधान खोजने के लिए उत्साही।",
      viewWork: "काम देखें",
      contact: "संपर्क करें",
    },
    about: {
      title: "परिचय",
      body: "अलॉयसियस कॉलेज में बीएससी कंप्यूटर साइंस के छात्र, UI/UX और फुल-स्टैक डेवलपमेंट में गहरी रुचि।",
    },
    skills: {
      title: "कौशल",
      programming: "प्रोग्रामिंग",
      web: "वेब तकनीकें",
      tools: "टूल्स और अवधारणाएँ",
    },
    projects: {
      title: "चुने हुए कार्य",
      items: [
        { name: "पोर्टफोलियो वेबसाइट", desc: "कौशल और प्रोजेक्ट्स दिखाने वाला आधुनिक UI।" },
        { name: "डायनामिक बैकग्राउंड के साथ लाइव क्लॉक", desc: "थीम परिवर्तन के साथ इंटरैक्टिव वेब एप।" },
        { name: "प्रोफ़ाइल कार्ड वेबपेज", desc: "उपयोगकर्ता प्रोफ़ाइल के लिए स्वच्छ UI कंपोनेंट।" },
      ],
    },
    experience: {
      title: "अनुभव",
      role: "फुल स्टैक वेब डेवलपमेंट इंटर्न",
      company: "Zephyr Technologies",
      points: [
        "फ्रंटएंड और बैकएंड दोनों पर काम किया",
        "रिस्पॉन्सिव वेब एप्लिकेशन बनाए",
        "डिबगिंग और समस्या-समाधान कौशल में सुधार",
      ],
    },
    resume: {
      title: "रिज्यूमे",
      desc: "शिक्षा, अनुभव और कौशल का संक्षिप्त अवलोकन।",
      download: "रिज्यूमे डाउनलोड करें",
    },
    contact: {
      title: "संपर्क करें",
      desc: "इंटर्नशिप, सहयोग और बातचीत के लिए उपलब्ध।",
      name: "नाम",
      email: "ईमेल",
      message: "संदेश",
      send: "संदेश भेजें",
      sent: "धन्यवाद — मैं जल्द ही उत्तर दूंगा।",
    },
    footer: { rights: "सर्वाधिकार सुरक्षित।" },
    loading: "लोड हो रहा है",
  },
} as const satisfies Record<Lang, Dict>;
