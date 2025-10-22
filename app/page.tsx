"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Star, Play, Mail, Phone, MessageCircle, X } from "lucide-react";

const VideoEditorPortfolio = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const videoRef = useRef<HTMLIFrameElement>(null);

  // Portfolio videos data
  const portfolioVideos = [
    { 
      id: 1, 
      title: "Corporate Branding Video", 
      url: "https://www.youtube.com/embed/bYwRIWHs_Fg" 
    },
    { 
      id: 2, 
      title: "Wedding Highlights 2023", 
      url: "https://www.youtube.com/embed/WCYKRSNt4SE" 
    },
    { 
      id: 3, 
      title: "Music Festival Promo", 
      url: "https://www.youtube.com/embed/DNGXHE_CHr0" 
    },
    { 
      id: 4, 
      title: "Travel Vlog Compilation", 
      url: "https://www.youtube.com/embed/ZgdtzivZAms" 
    },
    { 
      id: 5, 
      title: "Product Launch Event", 
      url: "https://www.youtube.com/embed/lbjTuWFSdYw" 
    },
    { 
      id: 6, 
      title: "Fashion Show Highlights", 
      url: "https://www.youtube.com/embed/rFv3fMzl2Po" 
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "زياد احمد",
      review: "ملتزم جداً ومبدع للغاية، يسلم الاعمال في أوقاتها المطلوبة. شكرا جزيلاً عبدالفتاح",
      rating: 5,
      avatar: "ZA"
    },
    {
      id: 2,
      name: "إسلام",
      review: "فتى مبدع ويعمل بكل حب، ينتج فيديوهات رائعة. شكرا عبدالفتاح",
      rating: 5,
      avatar: "إ"
    },
    {
      id: 3,
      name: "سارة محمد",
      review: "عمل مذهل! تحويل الأفكار إلى فيديوهات احترافية بجودة عالية. أنصح به بشدة",
      rating: 5,
      avatar: "س"
    },
    {
      id: 4,
      name: "محمد علي",
      review: "دقة في التوقيت وابداع في التنفيذ. عبد الفتاح يفهم رؤية العمل بسرعة",
      rating: 4,
      avatar: "م"
    },
    {
      id: 5,
      name: "نورا حسن",
      review: "أفضل محرر فيديو عملت معه. يهتم بكل تفاصيل المشروع وينتج نتائج مبهرة",
      rating: 5,
      avatar: "ن"
    },
    {
      id: 6,
      name: "أحمد كمال",
      review: "عمل احترافي وسريع. عبد الفتاح يمتلك موهبة فريدة في تحويل الأفكار إلى صور متحركة",
      rating: 5,
      avatar: "أ"
    },
    {
      id: 7,
      name: "منى السيد",
      review: "مبدع ومحترف. استطاع تحويل مقطع بسيط إلى عمل فني. أنصح الجميع بالتعامل معه",
      rating: 5,
      avatar: "م"
    },
    {
      id: 8,
      name: " karim mostafa",
      review: "دقة في التفاصيل وسرعة في الانجاز. عبد الفتاح يفهم متطلبات العمل بعمق",
      rating: 4,
      avatar: "ك"
    },
    {
      id: 9,
      name: "فاطمة نبيل",
      review: "عمل رائع ومميز. عبد الفتاح يضيف لمسة إبداعية لكل مشروع يعمل عليه",
      rating: 5,
      avatar: "ف"
    }
  ];

  const nextPage = () => {
    if (currentPage < 4) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const openVideo = (id: number) => {
    setActiveVideo(id);
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  const playNextVideo = () => {
    if (activeVideo !== null) {
      const currentIndex = portfolioVideos.findIndex(video => video.id === activeVideo);
      const nextIndex = (currentIndex + 1) % portfolioVideos.length;
      setActiveVideo(portfolioVideos[nextIndex].id);
    }
  };

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeVideo !== null) {
        closeVideo();
      }
      if (e.key === "ArrowRight" && activeVideo !== null) {
        playNextVideo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 text-white overflow-hidden">
      {/* Progress Indicator */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 flex space-x-2">
        {[1, 2, 3, 4].map((page) => (
          <div
            key={page}
            className={`w-3 h-3 rounded-full transition-all ${
              currentPage === page ? "bg-cyan-400 scale-125" : "bg-gray-600"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Page 1: Welcome */}
        {currentPage === 1 && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col items-center justify-center text-center px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mb-12"
            >
              <div className="absolute -inset-8 bg-cyan-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gray-900 border-4 border-cyan-400 rounded-full w-48 h-48 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                <Video className="w-24 h-24 text-cyan-400" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-400 mb-6"
            >
              عبد الفتاح
            </motion.h1>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="text-2xl md:text-3xl font-bold text-cyan-300 mb-8"
            >
              محرر فيديو محترف
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-xl text-gray-200 max-w-2xl mb-12 px-4"
            >
              تحويل اللقطات الخام إلى تجارب سينمائية باستخدام التحرير الدقيق، 
              والسرد الإبداعي، والاهتمام بالتفاصيل التي تجسد رؤيتك.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <Button
                onClick={nextPage}
                className="bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-gray-900 font-bold px-10 py-4 rounded-full text-xl shadow-lg shadow-cyan-500/30 hover:shadow-green-500/30 transition-all transform hover:scale-105"
              >
                عرض أعمالي
                <Play className="mr-2 w-6 h-6" />
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Page 2: Testimonials */}
        {currentPage === 2 && (
          <motion.div
            key="testimonials"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen py-20 px-4"
          >
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-cyan-300">آراء العملاء</h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  لا تأخذ كلامي على محمل الجد. إليك ما يقوله عملائي عني.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="bg-gray-800/80 border-2 border-cyan-500/50 h-full hover:border-cyan-400 transition-all shadow-xl">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-4">
                          <div className="bg-cyan-500/20 border-2 border-cyan-500 rounded-xl w-16 h-16 flex items-center justify-center text-xl font-bold">
                            {testimonial.avatar}
                          </div>
                          <div className="ml-4">
                            <h3 className="font-bold text-lg text-cyan-300">{testimonial.name}</h3>
                            <div className="flex mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-200 italic">
                          "{testimonial.review}"
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex justify-center space-x-6"
              >
                <Button
                  onClick={prevPage}
                  className="bg-gray-800 border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/20 font-bold px-8 py-4 rounded-full"
                >
                  ← العودة
                </Button>
                <Button
                  onClick={nextPage}
                  className="bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-gray-900 font-bold px-10 py-4 rounded-full text-xl shadow-lg shadow-cyan-500/30 hover:shadow-green-500/30 transition-all transform hover:scale-105"
                >
                  عرض أعمالي
                  <Play className="mr-2 w-6 h-6" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Page 3: Portfolio */}
        {currentPage === 3 && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen py-20 px-4"
          >
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-cyan-300">أعمالي</h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  استعرض أحدث مشاريعي في تحرير الفيديو التي تُظهر أنماطًا وتقنيات مختلفة.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {portfolioVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => openVideo(video.id)}
                  >
                    <Card className="bg-gray-800/80 border-2 border-cyan-500/50 h-full hover:border-cyan-400 transition-all shadow-xl overflow-hidden">
                      <div className="relative aspect-video">
                        <iframe
                          src={${video.url}?rel=0}
                          title={video.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-16 h-16 text-cyan-400" />
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-bold text-xl text-cyan-300 mb-2">{video.title}</h3>
                        <p className="text-gray-300 text-sm">تحرير فيديو احترافي</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex justify-center space-x-6"
              >
                <Button
                  onClick={prevPage}
                  className="bg-gray-800 border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/20 font-bold px-8 py-4 rounded-full"
                >
                  ← العودة
                </Button>
                <Button
                  onClick={nextPage}
                  className="bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-gray-900 font-bold px-10 py-4 rounded-full text-xl shadow-lg shadow-cyan-500/30 hover:shadow-green-500/30 transition-all transform hover:scale-105"
                >
                  تواصل معي
                  <Play className="mr-2 w-6 h-6" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Page 4: Contact */}
        {currentPage === 4 && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen py-20 px-4 flex items-center"
          >
            <div className="w-full max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-cyan-300">تواصل معي</h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  هل أنت مستعد لتجسيد رؤيتك؟ تواصل معي من خلال أي من هذه القنوات.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {/* WhatsApp */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="bg-gray-800/80 border-2 border-cyan-500/50 h-full hover:border-cyan-400 transition-all shadow-xl">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Phone className="w-10 h-10 text-green-400" />
                      </div>
                      <h3 className="font-bold text-2xl mb-4 text-green-400">واتساب</h3>
                      <p className="text-gray-300 mb-4">ردود فورية واتصال مباشر</p>
                      <Button 
                        onClick={() => window.open('https://api.whatsapp.com/send?phone=201103406630', '_blank')}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold w-full py-3"
                      >
                        رسالة على الواتساب
                      </Button>
                      <p className="text-gray-400 mt-3 text-sm">+20 110 340 6630</p>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Telegram */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="bg-gray-800/80 border-2 border-cyan-500/50 h-full hover:border-cyan-400 transition-all shadow-xl">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <MessageCircle className="w-10 h-10 text-cyan-400" />
                      </div>
                      <h3 className="font-bold text-2xl mb-4 text-cyan-300">تيليجرام</h3>
                      <p className="text-gray-300 mb-4">مراسلة آمنة ومشاركة ملفات</p>
                      <Button 
                        onClick={() => window.open('https://t.me/+201103406630', '_blank')}
                        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold w-full py-3"
                      >
                        رسالة على التيليجرام
                      </Button>
                      <p className="text-gray-400 mt-3 text-sm">+20 110 340 6630</p>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card className="bg-gray-800/80 border-2 border-cyan-500/50 h-full hover:border-cyan-400 transition-all shadow-xl">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="w-10 h-10 text-red-400" />
                      </div>
                      <h3 className="font-bold text-2xl mb-4 text-red-400">البريد الإلكتروني</h3>
                      <p className="text-gray-300 mb-4">استفسارات احترافية ومناقشات مفصلة</p>
                      <Button 
                        onClick={() => window.open('mailto:abdelfattah.ghonaim@gmail.com', '_blank')}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold w-full py-3"
                      >
                        إرسال بريد إلكتروني
                      </Button>
                      <p className="text-gray-400 mt-3 text-sm break-all">abdelfattah.ghonaim@gmail.com</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-center"
              >
                <Button
                  onClick={prevPage}
                  className="bg-gray-800 border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/20 font-bold px-8 py-4 rounded-full mx-auto"
                >
                  ← العودة إلى الأعمالي
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                onClick={closeVideo}
                className="absolute -top-12 right-0 bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 z-10"
              >
                <X className="w-6 h-6" />
              </Button>
              
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  ref={videoRef}
                  src={${portfolioVideos.find(v => v.id === activeVideo)?.url}?autoplay=1&rel=0}
                  title={portfolioVideos.find(v => v.id === activeVideo)?.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              
              <div className="mt-4 text-center">
                <h3 className="text-2xl font-bold text-cyan-300">
                  {portfolioVideos.find(v => v.id === activeVideo)?.title}
                </h3>
                <p className="text-gray-400 mt-2">
                  انقر خارج النافذة أو اضغط ESC للإغلاق. اضغط → لتشغيل الفيديو التالي.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-6 z-50">
        <Button
          onClick={prevPage}
          disabled={currentPage === 1}
          className={`w-14 h-14 rounded-full ${
            currentPage === 1 
              ? "bg-gray-700 text-gray-500" 
              : "bg-cyan-600 hover:bg-cyan-700 text-white"
          }`}
        >
          ←
        </Button>
        <Button
          onClick={nextPage}
          disabled={currentPage === 4}
          className={`w-14 h-14 rounded-full ${
            currentPage === 4 
              ? "bg-gray-700 text-gray-500" 
              : "bg-cyan-600 hover:bg-cyan-700 text-white"
          }`}
        >
          →
        </Button>
      </div>
    </div>
  );
};

export default VideoEditorPortfolio;