(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [931], {
        6805: function(e, s, t) {
            Promise.resolve().then(t.bind(t, 9555)), Promise.resolve().then(t.bind(t, 5081)), Promise.resolve().then(t.bind(t, 1722)), Promise.resolve().then(t.t.bind(t, 4597, 23)), Promise.resolve().then(t.bind(t, 1648)), Promise.resolve().then(t.bind(t, 1567)), Promise.resolve().then(t.t.bind(t, 4663, 23)), Promise.resolve().then(t.t.bind(t, 9498, 23))
        },
        9555: function(e, s, t) {
            "use strict";
            t.d(s, {
                default: function() {
                    return f
                }
            });
            var l = t(3890),
                a = t(8496),
                r = t(7737);

            function n(e) {
                let {
                    flip: s = !1
                } = e;
                return (0, l.jsx)("div", {
                    className: "slash-divider",
                    "aria-hidden": "true",
                    children: (0, l.jsxs)("svg", {
                        viewBox: "0 0 1200 64",
                        preserveAspectRatio: "none",
                        className: s ? "scale-x-[-1]" : "",
                        children: [(0, l.jsx)("polygon", {
                            points: "0,64 1200,0 1200,64",
                            fill: "#111111"
                        }), (0, l.jsx)("polygon", {
                            points: "0,64 900,0 940,0 0,64",
                            fill: "#DC2626",
                            opacity: "0.9"
                        }), (0, l.jsx)("polygon", {
                            points: "0,64 960,0 972,0 0,64",
                            fill: "#2563EB",
                            opacity: "0.85"
                        })]
                    })
                })
            }
            var i = t(7769);
            let o = e => null == e ? void 0 : e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
                c = e => {
                    let s = "",
                        t = !1;
                    for (let l of e) {
                        if ("-" === l || "_" === l || l <= " ") {
                            t = s.length > 0;
                            continue
                        }
                        0 === s.length ? s += l.toLowerCase() : s += t ? l.toUpperCase() : l, t = !1
                    }
                    return s
                },
                d = e => {
                    let s = c(e);
                    return s.charAt(0).toUpperCase() + s.slice(1)
                };
            var x = t(1567);

            function m(e) {
                let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                    t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                    l = "string" == typeof e ? function(e, s) {
                        let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                        if (null == s) throw Error("[lucide]: iconNode is required when icon name is used");
                        return {
                            name: o(e),
                            size: 24,
                            node: s,
                            ...t.length > 0 ? {
                                aliases: t
                            } : {}
                        }
                    }(e, s, t) : e,
                    r = (0, a.forwardRef)((e, s) => {
                        let {
                            className: t,
                            ...r
                        } = e;
                        return (0, a.createElement)(x.default, {
                            ref: s,
                            icon: l,
                            className: t,
                            ...r
                        })
                    });
                return l.name && (r.displayName = d(l.name)), r
            }
            let u = {
                name: "volume-x",
                size: 24,
                node: [
                    ["path", {
                        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
                        key: "1p7khw"
                    }],
                    ["path", {
                        d: "m16.5 14.5 5-5",
                        key: "cul3yw"
                    }],
                    ["path", {
                        d: "m16.5 9.5 5 5",
                        key: "1akey5"
                    }]
                ]
            };
            u.node;
            let h = m(u),
                p = {
                    name: "volume-2",
                    size: 24,
                    node: [
                        ["path", {
                            d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
                            key: "uqj9uw"
                        }],
                        ["path", {
                            d: "M16 9a5 5 0 0 1 0 6",
                            key: "1q6k2b"
                        }],
                        ["path", {
                            d: "M19.364 18.364a9 9 0 0 0 0-12.728",
                            key: "ijwkga"
                        }]
                    ]
                };
            p.node;
            let b = m(p);

            function f() {
                let [e, s] = (0, a.useState)(!0), t = (0, a.useRef)(null);
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(n, {}), (0, l.jsx)("section", {
                        id: "about",
                        className: "bg-surface py-24 lg:py-32",
                        children: (0, l.jsxs)("div", {
                            className: "container-px mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 items-center",
                            children: [(0, l.jsxs)("div", {
                                className: "lg:col-span-7 space-y-12",
                                children: [(0, l.jsxs)(r.Z, {
                                    children: [(0, l.jsx)("p", {
                                        className: "eyebrow text-red mb-4",
                                        children: "About Us"
                                    }), (0, l.jsxs)("h2", {
                                        className: "font-display uppercase text-4xl sm:text-5xl leading-[0.98] mb-6",
                                        children: ["More Than a Gym", (0, l.jsx)("br", {}), (0, l.jsx)("span", {
                                            className: "text-blue",
                                            children: "A Fitness Family"
                                        })]
                                    }), (0, l.jsx)("p", {
                                        className: "text-ink-muted leading-relaxed",
                                        children: "At HSR Fitness World, fitness is more than exercise — it is a lifestyle. For over 16 years, we have helped individuals achieve their fitness goals through professional guidance, structured training programs, nutrition support, and a supportive community environment."
                                    }), (0, l.jsx)("p", {
                                        className: "text-ink-muted leading-relaxed mt-4",
                                        children: "Whether your goal is weight loss, muscle gain, improved athletic performance, or overall wellness, our team is committed to helping you succeed."
                                    })]
                                }), (0, l.jsxs)(r.Z, {
                                    delay: 120,
                                    children: [(0, l.jsx)("p", {
                                        className: "eyebrow text-ink-faint mb-5",
                                        children: "Why Members Love Us"
                                    }), (0, l.jsx)("ul", {
                                        className: "grid sm:grid-cols-2 gap-4",
                                        children: i.L8.map((e, s) => (0, l.jsxs)("li", {
                                            className: "flex items-center gap-4 border border-line bg-surface2 p-5 hover:bg-surface2/80 transition-colors",
                                            children: [(0, l.jsx)("span", {
                                                className: "font-mono text-blue text-sm",
                                                children: String(s + 1).padStart(2, "0")
                                            }), (0, l.jsx)("span", {
                                                className: "font-medium text-ink",
                                                children: e
                                            })]
                                        }, e))
                                    })]
                                })]
                            }), (0, l.jsx)("div", {
                                className: "lg:col-span-5 flex justify-center",
                                children: (0, l.jsx)(r.Z, {
                                    delay: 200,
                                    className: "w-full max-w-md",
                                    children: (0, l.jsxs)("div", {
                                        className: "relative aspect-[9/16] w-full overflow-hidden border border-line rounded-lg bg-surface2 group shadow-2xl",
                                        children: [(0, l.jsx)("video", {
                                            ref: t,
                                            src: "/gallery/interor.mp4",
                                            autoPlay: !0,
                                            loop: !0,
                                            muted: !0,
                                            playsInline: !0,
                                            className: "w-full h-full object-cover"
                                        }), (0, l.jsx)("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 opacity-90 group-hover:opacity-100 transition-opacity"
                                        }), (0, l.jsx)("button", {
                                            "aria-label": e ? "Unmute video" : "Mute video",
                                            onClick: () => {
                                                t.current && (t.current.muted = !t.current.muted, s(t.current.muted))
                                            },
                                            className: "absolute top-4 right-4 z-20 p-3 bg-base/80 backdrop-blur-md hover:bg-red/90 hover:scale-105 active:scale-95 transition-all text-ink border border-line rounded-full shadow-lg",
                                            children: e ? (0, l.jsx)(h, {
                                                className: "h-5 w-5"
                                            }) : (0, l.jsx)(b, {
                                                className: "h-5 w-5"
                                            })
                                        }), (0, l.jsxs)("div", {
                                            className: "absolute bottom-6 left-6 right-6 z-10 pointer-events-none",
                                            children: [(0, l.jsx)("span", {
                                                className: "eyebrow text-red block mb-1",
                                                children: "Gym walkthrough"
                                            }), (0, l.jsx)("h3", {
                                                className: "text-xl font-semibold text-ink leading-tight uppercase font-display",
                                                children: "Inside HSR Fitness World"
                                            }), (0, l.jsx)("p", {
                                                className: "text-xs text-ink-muted mt-1 leading-snug",
                                                children: "Take a virtual walkthrough our state-of-the-art facility."
                                            })]
                                        })]
                                    })
                                })
                            })]
                        })
                    })]
                })
            }
        },
        5081: function(e, s, t) {
            "use strict";
            t.d(s, {
                default: function() {
                    return i
                }
            });
            var l = t(3890),
                a = t(8496),
                r = t(7737),
                n = t(7769);

            function i() {
                let [e, s] = (0, a.useState)(""), [t, i] = (0, a.useState)(""), [o, c] = (0, a.useState)(n.LB[0]), [d, x] = (0, a.useState)(n.gL[0]), [m, u] = (0, a.useState)(""), [h, p] = (0, a.useState)(!1), [b, f] = (0, a.useState)(!1);
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)("section", {
                        id: "contact",
                        className: "bg-base py-24 lg:py-32 grain border-b border-line",
                        children: (0, l.jsxs)("div", {
                            className: "container-px mx-auto max-w-7xl",
                            children: [(0, l.jsxs)(r.Z, {
                                children: [(0, l.jsx)("p", {
                                    className: "eyebrow text-red mb-4 text-center",
                                    children: "Visit Us"
                                }), (0, l.jsxs)("h2", {
                                    className: "font-display uppercase text-4xl sm:text-5xl text-center mb-16",
                                    children: ["Our ", (0, l.jsx)("span", {
                                        className: "text-blue",
                                        children: "Location"
                                    })]
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "grid lg:grid-cols-2 gap-10 items-stretch",
                                children: [(0, l.jsx)(r.Z, {
                                    children: (0, l.jsxs)("div", {
                                        className: "border border-line bg-surface p-8 sm:p-10 rounded-xl flex flex-col justify-between h-full space-y-8 shadow-2xl",
                                        children: [(0, l.jsxs)("div", {
                                            className: "space-y-6",
                                            children: [(0, l.jsxs)("div", {
                                                children: [(0, l.jsx)("p", {
                                                    className: "eyebrow text-red mb-2",
                                                    children: "Address"
                                                }), (0, l.jsx)("p", {
                                                    className: "text-lg text-ink leading-relaxed",
                                                    children: n.kR.address
                                                })]
                                            }), (0, l.jsxs)("div", {
                                                className: "border-t border-line pt-6 space-y-4",
                                                children: [(0, l.jsxs)("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [(0, l.jsx)("span", {
                                                        className: "eyebrow text-ink-faint w-24 shrink-0",
                                                        children: "Phone:"
                                                    }), (0, l.jsx)("a", {
                                                        href: "tel:+".concat(n.kR.phoneIntl),
                                                        className: "text-lg text-blue font-mono hover:underline",
                                                        children: n.kR.phone
                                                    })]
                                                }), (0, l.jsxs)("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [(0, l.jsx)("span", {
                                                        className: "eyebrow text-ink-faint w-24 shrink-0",
                                                        children: "Email:"
                                                    }), (0, l.jsx)("a", {
                                                        href: "mailto:".concat(n.kR.email),
                                                        className: "text-lg text-blue hover:underline break-all",
                                                        children: n.kR.email
                                                    })]
                                                }), (0, l.jsxs)("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [(0, l.jsx)("span", {
                                                        className: "eyebrow text-ink-faint w-24 shrink-0",
                                                        children: "Instagram:"
                                                    }), (0, l.jsx)("button", {
                                                        type: "button",
                                                        onClick: () => f(!0),
                                                        className: "text-lg text-blue hover:underline text-left font-semibold",
                                                        children: "@hsr_fitness"
                                                    })]
                                                })]
                                            })]
                                        }), (0, l.jsxs)("div", {
                                            className: "border-t border-line pt-6 space-y-4",
                                            children: [(0, l.jsx)("p", {
                                                className: "eyebrow text-ink-faint mb-3",
                                                children: "Amenities Available"
                                            }), (0, l.jsx)("ul", {
                                                className: "flex flex-wrap gap-2",
                                                children: n.ge.map(e => (0, l.jsx)("li", {
                                                    className: "text-xs border border-line px-3 py-1.5 bg-surface2 text-ink-muted",
                                                    children: e
                                                }, e))
                                            })]
                                        }), (0, l.jsxs)("div", {
                                            className: "flex flex-wrap gap-3 pt-6 border-t border-line",
                                            children: [(0, l.jsx)("a", {
                                                href: "tel:+".concat(n.kR.phoneIntl),
                                                className: "btn-outline text-sm py-2.5 px-5",
                                                children: "Call Now"
                                            }), (0, l.jsx)("a", {
                                                href: n.kR.whatsappLink,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "inline-flex items-center gap-2 bg-whatsapp text-black font-bold px-5 py-2.5 text-sm hover:brightness-110 transition rounded-sm shadow-md",
                                                children: "WhatsApp Now"
                                            }), (0, l.jsx)("a", {
                                                href: n.kR.mapsDirections,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "btn-outline text-sm py-2.5 px-5",
                                                children: "Get Directions"
                                            })]
                                        })]
                                    })
                                }), (0, l.jsx)(r.Z, {
                                    delay: 100,
                                    children: (0, l.jsx)("div", {
                                        className: "border border-line rounded-xl overflow-hidden shadow-2xl h-[350px] lg:h-full min-h-[350px] aspect-square lg:aspect-auto",
                                        children: (0, l.jsx)("iframe", {
                                            src: n.kR.mapsEmbed,
                                            width: "100%",
                                            height: "100%",
                                            style: {
                                                border: 0,
                                                filter: "invert(0.92) hue-rotate(180deg)"
                                            },
                                            loading: "lazy",
                                            referrerPolicy: "no-referrer-when-downgrade",
                                            title: "HSR Fitness World location"
                                        })
                                    })
                                })]
                            })]
                        })
                    }), (0, l.jsx)("section", {
                        id: "contact-form",
                        className: "bg-surface py-24 lg:py-32 grain",
                        children: (0, l.jsxs)("div", {
                            className: "container-px mx-auto max-w-7xl",
                            children: [(0, l.jsxs)(r.Z, {
                                children: [(0, l.jsx)("p", {
                                    className: "eyebrow text-red mb-4 text-center",
                                    children: "Contact Us"
                                }), (0, l.jsxs)("h2", {
                                    className: "font-display uppercase text-4xl sm:text-5xl text-center mb-4",
                                    children: ["Get In ", (0, l.jsx)("span", {
                                        className: "text-blue",
                                        children: "Touch"
                                    })]
                                }), (0, l.jsx)("p", {
                                    className: "text-ink-muted text-center max-w-lg mx-auto mb-16",
                                    children: "Ready to start? Fill out our quick form to message us on WhatsApp and activate your free workout trial."
                                })]
                            }), (0, l.jsx)(r.Z, {
                                delay: 100,
                                children: (0, l.jsxs)("div", {
                                    className: "border border-line bg-base p-8 sm:p-12 rounded-xl max-w-3xl mx-auto shadow-2xl",
                                    children: [(0, l.jsx)("p", {
                                        className: "eyebrow text-red mb-2",
                                        children: "Send Inquiry on WhatsApp"
                                    }), (0, l.jsx)("h3", {
                                        className: "font-display uppercase text-3xl mb-8",
                                        children: "Membership Inquiry"
                                    }), (0, l.jsxs)("form", {
                                        onSubmit: s => {
                                            s.preventDefault();
                                            let l = "Hi HSR Fitness World,\n\nI would like to know more about joining.\n\nName: ".concat(e, "\nPhone: ").concat(t, "\nFitness Goal: ").concat(o, "\nInterested Plan: ").concat(d, "\n\nAdditional Message:\n").concat(m || "-", "\n\nThank you."),
                                                a = "".concat(n.kR.whatsappLink, "?text=").concat(encodeURIComponent(l));
                                            p(!0), window.open(a, "_blank", "noopener,noreferrer")
                                        },
                                        className: "space-y-6",
                                        children: [(0, l.jsxs)("div", {
                                            children: [(0, l.jsx)("label", {
                                                htmlFor: "name",
                                                className: "eyebrow text-ink-faint block mb-2",
                                                children: "Full Name"
                                            }), (0, l.jsx)("input", {
                                                id: "name",
                                                required: !0,
                                                value: e,
                                                onChange: e => s(e.target.value),
                                                placeholder: "Your full name",
                                                className: "w-full bg-surface2 border border-line px-4 py-3 text-ink placeholder:text-ink-faint focus:border-blue outline-none"
                                            })]
                                        }), (0, l.jsxs)("div", {
                                            children: [(0, l.jsx)("label", {
                                                htmlFor: "phone",
                                                className: "eyebrow text-ink-faint block mb-2",
                                                children: "Phone Number"
                                            }), (0, l.jsx)("input", {
                                                id: "phone",
                                                required: !0,
                                                type: "tel",
                                                value: t,
                                                onChange: e => i(e.target.value),
                                                placeholder: "Your phone number",
                                                className: "w-full bg-surface2 border border-line px-4 py-3 text-ink placeholder:text-ink-faint focus:border-blue outline-none"
                                            })]
                                        }), (0, l.jsxs)("div", {
                                            className: "grid sm:grid-cols-2 gap-6",
                                            children: [(0, l.jsxs)("div", {
                                                children: [(0, l.jsx)("label", {
                                                    htmlFor: "goal",
                                                    className: "eyebrow text-ink-faint block mb-2",
                                                    children: "Fitness Goal"
                                                }), (0, l.jsx)("select", {
                                                    id: "goal",
                                                    value: o,
                                                    onChange: e => c(e.target.value),
                                                    className: "w-full bg-surface2 border border-line px-4 py-3 text-ink focus:border-blue outline-none",
                                                    children: n.LB.map(e => (0, l.jsx)("option", {
                                                        value: e,
                                                        children: e
                                                    }, e))
                                                })]
                                            }), (0, l.jsxs)("div", {
                                                children: [(0, l.jsx)("label", {
                                                    htmlFor: "plan",
                                                    className: "eyebrow text-ink-faint block mb-2",
                                                    children: "Membership Plan"
                                                }), (0, l.jsx)("select", {
                                                    id: "plan",
                                                    value: d,
                                                    onChange: e => x(e.target.value),
                                                    className: "w-full bg-surface2 border border-line px-4 py-3 text-ink focus:border-blue outline-none",
                                                    children: n.gL.map(e => (0, l.jsx)("option", {
                                                        value: e,
                                                        children: e
                                                    }, e))
                                                })]
                                            })]
                                        }), (0, l.jsxs)("div", {
                                            children: [(0, l.jsx)("label", {
                                                htmlFor: "message",
                                                className: "eyebrow text-ink-faint block mb-2",
                                                children: "Additional Message"
                                            }), (0, l.jsx)("textarea", {
                                                id: "message",
                                                value: m,
                                                onChange: e => u(e.target.value),
                                                rows: 3,
                                                placeholder: "Anything else we should know?",
                                                className: "w-full bg-surface2 border border-line px-4 py-3 text-ink placeholder:text-ink-faint focus:border-blue outline-none resize-none"
                                            })]
                                        }), (0, l.jsx)("button", {
                                            type: "submit",
                                            className: "btn-primary w-full justify-center text-base py-3.5",
                                            children: "Send Inquiry on WhatsApp"
                                        }), h && (0, l.jsx)("p", {
                                            className: "text-sm text-blue text-center",
                                            role: "status",
                                            children: "Opening WhatsApp with your inquiry filled in…"
                                        })]
                                    })]
                                })
                            })]
                        })
                    }), b && (0, l.jsx)("div", {
                        role: "presentation",
                        className: "fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-gallery-fade",
                        onClick: () => f(!1),
                        children: (0, l.jsxs)("div", {
                            className: "bg-neutral-900 border border-line p-8 rounded-xl max-w-md w-full relative shadow-2xl space-y-6 text-center",
                            onClick: e => e.stopPropagation(),
                            children: [(0, l.jsx)("button", {
                                onClick: () => f(!1),
                                className: "absolute top-4 right-4 text-ink-faint hover:text-red transition-colors p-1",
                                "aria-label": "Close modal",
                                children: (0, l.jsx)("svg", {
                                    viewBox: "0 0 24 24",
                                    className: "h-6 w-6",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    children: (0, l.jsx)("path", {
                                        d: "M18 6L6 18M6 6l12 12"
                                    })
                                })
                            }), (0, l.jsx)("div", {
                                className: "flex justify-center",
                                children: (0, l.jsx)("div", {
                                    className: "h-16 w-16 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg",
                                    children: (0, l.jsx)("svg", {
                                        viewBox: "0 0 24 24",
                                        className: "h-10 w-10",
                                        fill: "currentColor",
                                        children: (0, l.jsx)("path", {
                                            d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
                                        })
                                    })
                                })
                            }), (0, l.jsxs)("div", {
                                className: "space-y-3",
                                children: [(0, l.jsx)("h3", {
                                    className: "font-display uppercase text-2xl text-white",
                                    children: "Follow Us on Instagram"
                                }), (0, l.jsx)("p", {
                                    className: "text-xl text-blue font-mono",
                                    children: "@hsr_fitness"
                                }), (0, l.jsx)("p", {
                                    className: "text-sm text-ink-muted leading-relaxed",
                                    children: "Join our fitness family online! Connect for workout tutorials, transformation stories, and updates on outdoor trekking adventures."
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "flex flex-col gap-3 pt-2",
                                children: [(0, l.jsx)("a", {
                                    href: n.kR.instagram,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    onClick: () => f(!1),
                                    className: "btn-primary justify-center w-full py-3",
                                    children: "Open Instagram"
                                }), (0, l.jsx)("button", {
                                    type: "button",
                                    onClick: () => f(!1),
                                    className: "btn-outline justify-center w-full py-3",
                                    children: "Maybe Later"
                                })]
                            })]
                        })
                    })]
                })
            }
        },
        7737: function(e, s, t) {
            "use strict";
            t.d(s, {
                Z: function() {
                    return a
                }
            });
            var l = t(3890);

            function a(e) {
                let {
                    children: s,
                    className: t = ""
                } = e;
                return (0, l.jsx)("div", {
                    className: "reveal ".concat(t),
                    children: s
                })
            }
        },
        1648: function(e, s, t) {
            "use strict";
            t.d(s, {
                default: function() {
                    return c
                }
            });
            var l = t(3890),
                a = t(6060),
                r = t(8496),
                n = t(7737),
                i = t(7769);

            function o(e) {
                let {
                    count: s
                } = e;
                return (0, l.jsx)("div", {
                    className: "flex gap-1 text-blue",
                    "aria-label": "".concat(s, " out of 5 stars"),
                    children: Array.from({
                        length: 5
                    }).map((e, t) => (0, l.jsx)("svg", {
                        viewBox: "0 0 20 20",
                        className: "h-4 w-4",
                        fill: t < s ? "currentColor" : "none",
                        stroke: "currentColor",
                        children: (0, l.jsx)("path", {
                            d: "M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2-5.6-3.3-5.6 3.3 1.4-6.2L1 7.5l6.4-.6L10 1z",
                            strokeWidth: "1"
                        })
                    }, t))
                })
            }

            function c() {
                let [e, s] = (0, r.useState)(0), [t, c] = (0, r.useState)(null), [d, x] = (0, r.useState)(null), m = i.pb.length, u = e => s(s => (s + e + m) % m);
                return (0, l.jsx)("section", {
                    className: "bg-base py-24 lg:py-32 grain",
                    children: (0, l.jsxs)("div", {
                        className: "container-px mx-auto max-w-7xl",
                        children: [(0, l.jsxs)(n.Z, {
                            children: [(0, l.jsx)("p", {
                                className: "eyebrow text-red mb-4 text-center",
                                children: "What Our Members Say"
                            }), (0, l.jsxs)("h2", {
                                className: "font-display uppercase text-4xl sm:text-5xl text-center mb-16",
                                children: ["Real Stories, ", (0, l.jsx)("span", {
                                    className: "text-blue",
                                    children: "Real Results"
                                })]
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "max-w-3xl mx-auto",
                            children: [(0, l.jsxs)("div", {
                                onTouchStart: e => {
                                    x(null), c(e.targetTouches[0].clientX)
                                },
                                onTouchMove: e => {
                                    x(e.targetTouches[0].clientX)
                                },
                                onTouchEnd: () => {
                                    if (!t || !d) return;
                                    let e = t - d;
                                    e > 50 ? u(1) : e < -50 && u(-1)
                                },
                                className: "border border-line bg-surface p-9 sm:p-12 min-h-[360px] flex flex-col justify-between select-none cursor-grab active:cursor-grabbing",
                                children: [(0, l.jsxs)("div", {
                                    children: [(0, l.jsx)(o, {
                                        count: i.pb[e].rating
                                    }), (0, l.jsxs)("p", {
                                        className: "mt-6 text-lg sm:text-xl leading-relaxed font-display normal-case tracking-normal",
                                        children: ["“", i.pb[e].quote, "”"]
                                    })]
                                }), (0, l.jsxs)("div", {
                                    className: "mt-8 flex items-center gap-4",
                                    children: [(0, l.jsx)("div", {
                                        className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line bg-base",
                                        children: (0, l.jsx)(a.default, {
                                            src: "/memberIcon.png",
                                            alt: "".concat(i.pb[e].name, " profile"),
                                            fill: !0,
                                            sizes: "56px",
                                            className: "object-cover"
                                        })
                                    }), (0, l.jsxs)("div", {
                                        children: [(0, l.jsx)("p", {
                                            className: "eyebrow text-ink",
                                            children: i.pb[e].name
                                        }), (0, l.jsx)("p", {
                                            className: "mt-1 text-xs text-ink-faint",
                                            children: i.pb[e].date
                                        })]
                                    })]
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "flex flex-wrap items-center justify-between gap-5 mt-7",
                                children: [(0, l.jsx)("div", {
                                    className: "flex gap-2",
                                    children: i.pb.map((t, a) => (0, l.jsx)("button", {
                                        "aria-label": "Go to testimonial ".concat(a + 1),
                                        onClick: () => s(a),
                                        className: "h-1.5 w-6 transition-colors ".concat(a === e ? "bg-blue" : "bg-line")
                                    }, a))
                                }), (0, l.jsxs)("div", {
                                    className: "flex gap-3",
                                    children: [(0, l.jsx)("a", {
                                        href: i.kR.googleReviews,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "h-10 border border-line px-4 flex items-center justify-center text-xs font-semibold uppercase tracking-wider hover:border-blue hover:text-blue",
                                        children: "View on Google"
                                    }), (0, l.jsx)("button", {
                                        "aria-label": "Previous testimonial",
                                        onClick: () => u(-1),
                                        className: "h-10 w-10 border border-line flex items-center justify-center hover:border-blue hover:text-blue",
                                        children: "←"
                                    }), (0, l.jsx)("button", {
                                        "aria-label": "Next testimonial",
                                        onClick: () => u(1),
                                        className: "h-10 w-10 border border-line flex items-center justify-center hover:border-blue hover:text-blue",
                                        children: "→"
                                    })]
                                })]
                            })]
                        })]
                    })
                })
            }
        },
        4597: function() {}
    },
    function(e) {
        e.O(0, [74, 495, 133, 722, 649, 945, 744], function() {
            return e(e.s = 6805)
        }), _N_E = e.O()
    }
]);