"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [722], {
        1722: function(e, a, t) {
            t.d(a, {
                default: function() {
                    return l
                }
            });
            var n = t(3890),
                r = t(8496),
                o = t(6060),
                s = t(8779),
                i = t(7769);

            function l() {
                let [e, a] = (0, r.useState)(!1), t = (0, s.usePathname)(), [l, h] = (0, r.useState)("/"), m = (0, r.useRef)(new Map);
                return (0, r.useEffect)(() => {
                    if ("/" !== t) {
                        h(t);
                        return
                    }
                    let e = i.FV.map(e => {
                            if ("/" === e.href) return document.getElementById("home");
                            let a = e.href.match(/#([a-zA-Z0-9_-]+)/);
                            return a ? document.getElementById(a[1]) : null
                        }).filter(e => !!e),
                        a = new IntersectionObserver(e => {
                            e.forEach(e => {
                                m.current.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
                            });
                            let a = [...m.current.entries()].sort((e, a) => a[1] - e[1])[0];
                            (null == a ? void 0 : a[1]) > 0 && ("home" === a[0] ? h("/") : h("/#".concat(a[0])))
                        }, {
                            rootMargin: "-18% 0px -62% 0px",
                            threshold: [0, .1, .25, .5, .75, 1]
                        });
                    return e.forEach(e => a.observe(e)), () => a.disconnect()
                }, [t]), (0, n.jsxs)("header", {
                    className: "fixed top-0 left-0 right-0 z-50 bg-base/90 backdrop-blur-md border-b border-line",
                    children: [(0, n.jsxs)("div", {
                        className: "container-px mx-auto max-w-7xl flex items-center justify-between h-20 sm:h-24 lg:h-28",
                        children: [(0, n.jsx)("a", {
                            href: "/",
                            className: "flex items-center gap-2 shrink-0",
                            children: (0, n.jsx)(o.default, {
                                src: "/logo.png",
                                alt: i.kR.name,
                                width: 280,
                                height: 125,
                                className: "h-16 w-auto sm:h-20 lg:h-24",
                                priority: !0
                            })
                        }), (0, n.jsx)("nav", {
                            className: "hidden lg:flex items-center gap-8",
                            children: i.FV.map(e => (0, n.jsx)("a", {
                                href: e.href,
                                "aria-current": l === e.href ? "page" : void 0,
                                className: "eyebrow relative py-3 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:bg-blue after:transition-transform ".concat(l === e.href ? "text-blue after:scale-x-100" : "text-ink-muted hover:text-ink after:scale-x-0"),
                                children: e.label
                            }, e.href))
                        }), (0, n.jsx)("a", {
                            href: "/#contact-form",
                            className: "hidden lg:inline-flex btn-primary text-sm",
                            children: "Book Free Trial"
                        }), (0, n.jsxs)("button", {
                            "aria-label": "Toggle menu",
                            "aria-expanded": e,
                            onClick: () => a(e => !e),
                            className: "lg:hidden flex flex-col gap-1.5 p-2",
                            children: [(0, n.jsx)("span", {
                                className: "block h-0.5 w-7 bg-ink transition-transform ".concat(e ? "translate-y-2 rotate-45" : "")
                            }), (0, n.jsx)("span", {
                                className: "block h-0.5 w-7 bg-ink transition-opacity ".concat(e ? "opacity-0" : "")
                            }), (0, n.jsx)("span", {
                                className: "block h-0.5 w-7 bg-ink transition-transform ".concat(e ? "-translate-y-2 -rotate-45" : "")
                            })]
                        })]
                    }), e && (0, n.jsxs)("nav", {
                        className: "lg:hidden bg-surface border-t border-line px-6 py-8 flex flex-col gap-6",
                        children: [i.FV.map(e => (0, n.jsx)("a", {
                            href: e.href,
                            onClick: () => a(!1),
                            "aria-current": l === e.href ? "page" : void 0,
                            className: "eyebrow border-l-2 py-2 pl-4 transition-colors ".concat(l === e.href ? "border-blue text-blue" : "border-transparent text-ink-muted hover:text-ink"),
                            children: e.label
                        }, e.href)), (0, n.jsx)("a", {
                            href: "/#contact-form",
                            onClick: () => a(!1),
                            className: "btn-primary justify-center text-sm mt-2",
                            children: "Book Free Trial"
                        })]
                    })]
                })
            }
        },
        7769: function(e, a, t) {
            t.d(a, {
                FV: function() {
                    return r
                },
                L8: function() {
                    return o
                },
                LB: function() {
                    return l
                },
                gL: function() {
                    return h
                },
                ge: function() {
                    return i
                },
                kR: function() {
                    return n
                },
                pb: function() {
                    return s
                }
            });
            let n = {
                    name: "HSR Fitness World",
                    phone: "+91 99163 18900",
                    phoneIntl: "919916318900",
                    email: "Darshu5588@gmail.com",
                    whatsappLink: "https://wa.me/919916318900",
                    instagram: "https://www.instagram.com/hsr_fitness",
                    address: "3rd Floor, 2630, 27th Main Rd, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102",
                    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d486.11031745792604!2d77.65154778075296!3d12.915270219805626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDU0JzU1LjAiTiA3N8KwMzknMDYuMyJF!5e0!3m2!1sen!2sin!4v1790179362561!5m2!1sen!2sin",
                    mapsDirections: "https://www.google.com/maps/dir/?api=1&destination=12.915270219805626,77.65154778075296",
                    googleReviews: "https://maps.app.goo.gl/8ars5oFBbhtUH1BH8"
                },
                r = [{
                    label: "Home",
                    href: "/"
                }, {
                    label: "About",
                    href: "/#about"
                }, {
                    label: "Features",
                    href: "/#features"
                }, {
                    label: "Plans",
                    href: "/#plans"
                }, {
                    label: "Location",
                    href: "/#contact"
                }, {
                    label: "Contact Us",
                    href: "/#contact-form"
                }, {
                    label: "Gallery",
                    href: "/gallery"
                }],
                o = ["Professional Guidance", "Friendly Community", "Personalized Support", "Clean and Modern Facilities", "Long-Term Results"];
            [...[2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 22, 23, 24, 25, 27, 28].map(e => ({
                src: "/gallery/gallery".concat(e, ".jpeg"),
                alt: "Inside HSR Fitness World gym - photo ".concat(e),
                label: "Inside HSR Fitness World"
            }))];
            let s = [{
                    quote: "I had started back on my workouts after a long gap, and I had been looking for something that truly matched my comfort level. I was on the hunt for the right place, and this gym happened to be the last one I checked out even though I’d been…",
                    name: "Google Maps Member",
                    date: "3 months ago",
                    rating: 5
                }, {
                    quote: "Amazing trainers, amazing results! I absolutely love this place and highly recommend it to anyone who wants to get their physique in shape. The trainers are truly awesome, supportive, and make you feel very comfortable. Their weekend group classes are challenging and fun, with a great focus on strength training along with cardio. Every day brings a new workout, so it never feels boring. I highly recommend personal training from Santosh, who is extremely knowledgeable and motivating. Darsan Sir is also fantastic, and a special mention to Swapan, who is very helpful and encouraging. If you join this gym, you’ll definitely see results—no question!",
                    name: "Google Maps Member",
                    date: "8 months ago",
                    rating: 5
                }, {
                    quote: "The gym is nice, the equipment is well maintained, and the gym stays pretty clean too. The environment feels motivating, whether you’re a beginner or working out regularly. Trainers are friendly, helpful, and always ready to guide whenever needed. Overall, a really good place.",
                    name: "Google Maps Member",
                    date: "4 weeks ago",
                    rating: 5
                }, {
                    quote: "I’ve been training here for a while now and every visit motivates me to become stronger—both physically and mentally. The equipment is great, the environment is supportive, and the community makes working out enjoyable and consistent. I’m also really excited about the upcoming trek plans. It’s awesome to see fitness mixed with adventure! Training here has improved my strength and prepared me for real outdoor challenges.",
                    name: "Google Maps Member",
                    date: "5 months ago",
                    rating: 5
                }, {
                    quote: "Amazing gym, amazing trainer, amazing workouts! I highly recommend this place to anyone who wants to get their physique shaped. The trainers are awesome and helpful, and they make you feel comfortable. Their weekend group classes are challenging and fun, with a focus on strength training, proper form, and cardio. Every day is a new workout, so it is never boring. I highly recommend personal training from Sapan. If you go here, you will see results—no question.",
                    name: "Google Maps Member",
                    date: "2 years ago",
                    rating: 5
                }, {
                    quote: "Training here for years. Budget-friendly compared to any gym in HSR, with good vibes and a good atmosphere.",
                    name: "Google Maps Member",
                    date: "A month ago",
                    rating: 5
                }],
                i = ["Locker Rooms & Showers", "Changing Rooms", "CCTV Surveillance", "Drinking Water Facility", "Online Classes", "On-Site Services", "Restroom Facilities", "Credit Card Payments", "Debit Card Payments", "Google Pay", "NFC Mobile Payments"],
                l = ["Weight Loss", "Muscle Gain", "General Fitness", "Strength Training"],
                h = ["1 Day Pass (₹300)", "1 Month (₹2,300)", "3 Months (₹5,000)", "6 Months (₹7,000)", "12 Months (₹10,000)"]
        }
    }
]);