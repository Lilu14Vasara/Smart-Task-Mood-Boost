import {useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import calmMusic from "../../assets/calm.mp3";



function SadMood() {
  const navigate = useNavigate();

  
  const messages = [
    "It’s okay to feel sad. You don’t have to hide it here 🤍",
    "Some days are heavier than others, and that’s completely human 🌧️",
    "Your sadness is valid. It deserves gentleness, not judgment 💛",
    "You are allowed to slow down today 🫶",
    "This feeling will not last forever, even if it feels strong right now 🌤️",
    "Take a deep breath. You are safe in this moment 🌿",
    "You don’t have to solve everything today.",
    "Crying is not weakness. It’s your heart asking to be heard 💧",
    "You matter, even on days you feel invisible ✨",
    "It’s okay if today is just about surviving.",
    "You are doing the best you can with what you have right now 💙",
    "Even quiet strength is still strength 🌸",
    "You deserve kindness — especially from yourself 🤍",
    "Sadness doesn’t make you broken. It makes you human.",
    "You are not alone in feeling this way 🤝",
    "It’s okay to not be okay sometimes.",
    "Resting your heart is important too 🌙",
    "Even storms run out of rain eventually 🌧️",
    "You have made it through hard days before. You can do it again 💪",
    "It’s okay if your only achievement today is getting through it.",
    "Your feelings are real, and they are important 🌼",
    "Be gentle with yourself tonight.",
    "You don’t have to be strong all the time.",
    "Healing is not linear. Some days go backward — and that’s okay 🌱",
    "You are still worthy of love, even when you feel low 💞",
    "It’s okay to take space and just breathe.",
    "This moment does not define your whole life.",
    "You deserve comfort and understanding 🤗",
    "Your heart is tired, not weak.",
    "Better days are possible — even if you can’t see them yet 🌈",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userText, setUserText] = useState("");
  const [response, setResponse] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;   // very soft
      audioRef.current.play().catch(() => {});
    }
  }, []);
  

  const toggleMusic = () => {
    if (!audioRef.current) return;
  
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
  
    setIsPlaying(!isPlaying);
  };
  


  const keywordResponses = {
    weak: "You are not weak. You kept going even when things were heavy. That is real strength 💛",

    losing:
      "Sometimes losing means you are trying. People who never try never lose — and never grow 🌱",

    failure:
      "Failing is not your identity. It is just one moment in your long story. Your story is still being written ✨",

    "not enough":
      "You are already enough. You don’t need to earn your worth — you already have it 🤍",

    unloved:
      "You are lovable exactly as you are. Sometimes love is delayed, not denied 💞",

    alone:
      "Feeling alone hurts, but remember — your feelings matter and you deserve connection 🤗",

    useless:
      "You are not useless. You have value even on days when you feel empty 🌸",

    "tired of trying":
      "It’s okay to pause and rest. Resting is not quitting, it’s healing 🫶",

    hopeless:
      "Hope can be very quiet sometimes, but it is still there waiting for you 🌤️",

    worthless:
      "Your worth is not decided by results or opinions. You matter simply because you exist 💫",

    rejected:
      "Rejection often redirects us to people and places that truly deserve us 🌼",

    ignored:
      "You deserve to be heard. Your thoughts and emotions are important 🌻",

    broken:
      "Even broken hearts still beat with courage. You are stronger than you think 💓",

    overthinking:
      "Your mind is trying to protect you, but you don’t have to carry every thought. Breathe slowly 🌿",

    "disappointed in myself":
      "Being disappointed means you care. And caring means you still have hope 💙",

    lost: "Feeling lost is sometimes the beginning of finding a better direction 🧭",

    confused: "You don’t need all answers today. Life unfolds step by step 🌺",

    empty:
      "Empty moments are often spaces where new strength and feelings can grow 🌷",

    "scared of future":
      "You have survived every day until now. That shows you have strength for tomorrow too 🌈",

    "not good enough":
      "You don’t have to be perfect to be valuable. Being real is already enough 🤍",

    pressure: "You are allowed to move at your own pace. Life is not a race 🐢",

    unwanted:
      "You are wanted in this world more than you realize. Your presence matters 🌎",

    invisible:
      "You may feel unseen, but your existence leaves marks in people’s lives 🌟",

    "comparing myself":
      "Your journey is unique. Comparing chapters from different books is never fair 📖",

    "behind in life":
      "Everyone has different timing. You are not late, you are on your own path ⏳",

    "doubt myself":
      "Self-doubt visits everyone, but it doesn’t define who you are. Your effort defines you 💪",

    unmotivated:
      "It’s okay to have slow days. Even the strongest people need quiet days 🌙",

    regret:
      "Regret shows you have grown. You understand more today than yesterday 🌹",

    crying:
      "Crying is not weakness. It is your heart releasing pain and asking for comfort 🫂",

    lonely:
      "Loneliness is painful, but it doesn’t mean you are unimportant. You deserve meaningful connections 🤝",

    stuck: "Being stuck is temporary. Small steps still move you forward 🚶",

    "burned out":
      "Burnout happens to people who care deeply. You deserve rest and kindness 🌼",

    unappreciated:
      "Not being appreciated doesn’t reduce your value. You are still special 🌸",

    ashamed:
      "You are allowed to make mistakes. You are still worthy of respect and love 💖",

    "giving up feeling":
      "If you feel like giving up, it means you have been strong for too long. It’s okay to ask for support 🤍",

    stressed:
      "You are carrying a lot right now. It’s okay to put some of it down 🫂",

    angry:
      "It’s okay to feel angry. Anger often hides hurt underneath. Be gentle with yourself 🤍",

    tired:
      "You are not lazy. You are tired. And tired hearts deserve rest, not pressure 🫶",
  };

  
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % messages.length);
  };

  
  const analyzeText = () => {
    const cleanedText = userText.toLowerCase().replace(/[^\w\s]/gi, ""); // remove punctuation

    let foundResponses = [];

    Object.keys(keywordResponses).forEach((keyword) => {
      if (cleanedText.includes(keyword.toLowerCase())) {
        foundResponses.push(keywordResponses[keyword]);
      }
    });

    if (foundResponses.length === 0) {
      setResponse(
        "Please, hear this: You are not alone, and your current pain is temporary, even if it feels like it will last forever. It is okay to feel heavy, it is okay to be broken, and it is okay to feel whatever you are feeling without trying to force a smile. Your sadness does not make you weak; it means you are human. A dark cloud is covering the great sun you are, but I promise you, that sun is still there. You have survived 100% of your worst days so far—you are a champion for making it through. The world is better because you are in it, and you are worthy of love, light, and happiness, even when you cannot see it. Please be kind to yourself and take it one breath at a time. The dawn is coming.🤍"
      );
    } else {
      setResponse(foundResponses.join(" "));
    }
  };
  const feelingsList = [
    {
      label: "I feel weak",
      response:
        "You are not weak. You kept going even when things were heavy. That is real strength 💛",
    },

    {
      label: "I feel like I'm losing",
      response:
        "Sometimes losing means you are trying. People who never try never lose — and never grow 🌱",
    },

    {
      label: "I feel like a failure",
      response:
        "Failing is not your identity. It is just one moment in your long story. Your story is still being written ✨",
    },

    {
      label: "I feel not enough",
      response:
        "You are already enough. You don’t need to earn your worth — you already have it 🤍",
    },

    {
      label: "I feel unloved",
      response:
        "You are lovable exactly as you are. Sometimes love is delayed, not denied 💞",
    },

    {
      label: "I feel alone",
      response:
        "Feeling alone hurts, but remember — your feelings matter and you deserve connection 🤗",
    },

    {
      label: "I feel useless",
      response:
        "You are not useless. You have value even on days when you feel empty 🌸",
    },

    {
      label: "I am tired of trying",
      response:
        "It’s okay to pause and rest. Resting is not quitting, it’s healing 🫶",
    },

    {
      label: "I feel hopeless",
      response:
        "Hope can be very quiet sometimes, but it is still there waiting for you 🌤️",
    },

    {
      label: "I feel worthless",
      response:
        "Your worth is not decided by results or opinions. You matter simply because you exist 💫",
    },

    {
      label: "I feel rejected",
      response:
        "Rejection often redirects us to people and places that truly deserve us 🌼",
    },

    {
      label: "I feel ignored",
      response:
        "You deserve to be heard. Your thoughts and emotions are important 🌻",
    },

    {
      label: "I feel broken",
      response:
        "Even broken hearts still beat with courage. You are stronger than you think 💓",
    },

    {
      label: "I am overthinking",
      response:
        "Your mind is trying to protect you, but you don’t have to carry every thought. Breathe slowly 🌿",
    },

    {
      label: "I am disappointed in myself",
      response:
        "Being disappointed means you care. And caring means you still have hope 💙",
    },

    {
      label: "I feel lost",
      response:
        "Feeling lost is sometimes the beginning of finding a better direction 🧭",
    },

    {
      label: "I feel confused",
      response:
        "You don’t need all answers today. Life unfolds step by step 🌺",
    },

    {
      label: "I feel empty",
      response:
        "Empty moments are often spaces where new strength and feelings can grow 🌷",
    },

    {
      label: "I am scared of the future",
      response:
        "You have survived every day until now. That shows you have strength for tomorrow too 🌈",
    },

    {
      label: "I feel not good enough",
      response:
        "You don’t have to be perfect to be valuable. Being real is already enough 🤍",
    },

    {
      label: "I feel pressure",
      response:
        "You are allowed to move at your own pace. Life is not a race 🐢",
    },

    {
      label: "I feel unwanted",
      response:
        "You are wanted in this world more than you realize. Your presence matters 🌎",
    },

    {
      label: "I feel invisible",
      response:
        "You may feel unseen, but your existence leaves marks in people’s lives 🌟",
    },

    {
      label: "I keep comparing myself",
      response:
        "Your journey is unique. Comparing chapters from different books is never fair 📖",
    },

    {
      label: "I feel behind in life",
      response:
        "Everyone has different timing. You are not late, you are on your own path ⏳",
    },

    {
      label: "I doubt myself",
      response:
        "Self-doubt visits everyone, but it doesn’t define who you are. Your effort defines you 💪",
    },

    {
      label: "I feel unmotivated",
      response:
        "It’s okay to have slow days. Even the strongest people need quiet days 🌙",
    },

    {
      label: "I regret something",
      response:
        "Regret shows you have grown. You understand more today than yesterday 🌹",
    },

    {
      label: "I feel like crying",
      response:
        "Crying is not weakness. It is your heart releasing pain and asking for comfort 🫂",
    },

    {
      label: "I feel lonely",
      response:
        "Loneliness is painful, but it doesn’t mean you are unimportant. You deserve meaningful connections 🤝",
    },

    {
      label: "I feel stuck",
      response:
        "Being stuck is temporary. Small steps still move you forward 🚶",
    },

    {
      label: "I feel burned out",
      response:
        "Burnout happens to people who care deeply. You deserve rest and kindness 🌼",
    },

    {
      label: "I feel unappreciated",
      response:
        "Not being appreciated doesn’t reduce your value. You are still special 🌸",
    },

    {
      label: "I feel ashamed",
      response:
        "You are allowed to make mistakes. You are still worthy of respect and love 💖",
    },

    {
      label: "I feel like giving up",
      response:
        "If you feel like giving up, it means you have been strong for too long. It’s okay to ask for support 🤍",
    },

    {
      label: "I feel stressed",
      response:
        "You are carrying a lot right now. It’s okay to put some of it down 🫂",
    },

    {
      label: "I feel angry",
      response:
        "It’s okay to feel angry. Anger often hides hurt underneath. Be gentle with yourself 🤍",
    },

    {
      label: "I feel tired",
      response:
        "You are not lazy. You are tired. And tired hearts deserve rest, not pressure 🫶",
    },
  ];
  return (
    <div className="h-screen bg-linear-to-br from-blue-100 via-blue-50 to-indigo-100 flex flex-col">
      

  
      {/* HEADER */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">🌧️ Safe Space</h1>
  

        <div className="flex items-center gap-3">
    
    <button
      onClick={toggleMusic}
      className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm text-white hover:bg-white/30 transition"
    >
      {isPlaying ? "🔊 On" : "🔇 Off"}
    </button>
     <button
          onClick={() => navigate("/dashboard")}
          className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
        >
          ← Back
        </button>

  </div>
      </div>
      

      
  
  
      {/* MAIN CONTENT */}
      <div className="flex flex-1 overflow-hidden p-6 gap-4">
  
        {/*  LEFT SIDE – Message + Next */}
        <div className="w-1/4 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-6 flex flex-col gap-56">
          
          <p className="text-gray-700 text-lg">
            {messages[currentIndex]}
          </p>
  
          <button
            onClick={handleNext}
            className="mt-6 px-4 py-2 bg-linear-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:scale-105 transition"
          >
            Next 🤍
          </button>
          
  
        </div>
  
  
        {/* 🌿 CENTER – Scrollable Feelings */}
        <div className="w-2/4 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl p-6 flex flex-col">
          
          <h2 className="text-xl font-semibold text-center mb-4 text-gray-700">
            How are you feeling?
          </h2>
  
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-3">
            <div className="grid grid-cols-1 gap-4">
              {feelingsList.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setResponse(item.response)}
                  className="p-4 bg-blue-100 hover:bg-blue-200 rounded-xl text-left transition duration-300"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
  
        </div>
  
  
        {/* 🌺 RIGHT SIDE – Response */}
        <div className="w-1/4 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-6 flex items-center justify-center text-center">
          {response ? (
            <p className="text-gray-800 font-medium">
              {response}
            </p>
          ) : (
            <p className="text-gray-400">
              Your reflection will appear here 🤍
            </p>
          )}
        </div>
  
      </div>
      <audio ref={audioRef} src={calmMusic} loop />
     

    </div>
  );
  
}

export default SadMood;
