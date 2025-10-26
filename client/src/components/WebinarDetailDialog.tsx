// components/WebinarDetailDialog.tsx

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Users, User, Clock, CheckCircle } from "lucide-react"; // Added CheckCircle

// Define the required shape of the webinar data
interface WebinarDetails {
    id: number;
    title: string;
    date: string;
    time: string;
    moderator: string;
    details: string; // Brief summary, which we will override with rich content for the detail view
}

interface WebinarDetailProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    webinarDetails: WebinarDetails;
}

// 🎯 NEW: Define the rich content block structure
const RICH_WEBINAR_DETAILS = {
    // This content is specifically for the "Want to make your investments truly global?" webinar (ID: 1)
    1: {
        tagline: "No more confusion, no more uncertainty and no unnecessary selling — just unbiased, deep researched content that empowers YOU.",
        sections: [
            {
                heading: "Confused about how resident Indians can invest abroad.",
                content: (
                    <>
                        Join leading financial journalist **Neil Borate** for a **high-impact webinar** that uncovers how **GIFT City (India’s International Financial Services Centre)** is changing the landscape of global investing.
                    </>
                )
            },
            {
                heading: "🌍 This power-packed session covers:",
                list: [
                    "Outbound Investments – How resident Indians can diversify globally via GIFT City, building robust portfolios beyond Indian markets.",
                    "Investments through Mutual Funds",
                    "Investment through GIFT city funds and PMS",
                    "Investment through broker accounts"
                ]
            },
            {
                heading: "👥 Who Will Benefit From This Webinar?",
                list: [
                    "Resident Indians looking to diversify holdings across global markets without complexity",
                    "Young professionals & first-time investors taking initial steps into cross-border investing"
                ]
            },
            {
                heading: "💡 Why Attend?",
                list: [
                    "Decode complex cross-border investment rules in simple terms",
                    "Learn how to invest globally without leaving India",
                    "Discover tax-efficient routes for RIs investing back home",
                    "Get step-by-step investing clarity you can apply instantly"
                ],
                useCheckIcon: true,
            }
        ]
    }
    // You would add structures for ID 2, 3, etc. here if they needed unique, rich formatting.
    // Example: 2: { ... content for Navigating the New Tax Regime }
};

export default function WebinarDetailDialog({ open, onOpenChange, webinarDetails }: WebinarDetailProps) {
    const [showForm, setShowForm] = useState(false);
    const [regName, setRegName] = useState("");
    const [regEmail, setRegEmail] = useState("");
    const [regPhone, setRegPhone] = useState("");

    const externalRegistrationUrl = `/webinars/register/${webinarDetails.id}`;
    const richContent = RICH_WEBINAR_DETAILS[webinarDetails.id as keyof typeof RICH_WEBINAR_DETAILS];

    const handleClose = (o: boolean) => {
        onOpenChange(o);
        if (!o) {
            setShowForm(false);
            setRegName("");
            setRegEmail("");
            setRegPhone("");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real application, you would send the form data to an API here
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">

                <DialogHeader className="border-b pb-4">
                    {/* 🎯 Updated Header to match the 'Presented by' format */}
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Presented by</p>
                    <DialogTitle className="text-2xl font-bold">
                        {webinarDetails.title}
                    </DialogTitle>
                </DialogHeader>

                {/* --- Webinar Details View (Stage 1) --- */}
                {!showForm && (
                    <div className="space-y-6 pt-1">

                        {/* 🎯 Section 1: Top Tagline */}
                        {richContent?.tagline && (
                            <p className="text-sm italic text-muted-foreground border-l-4 border-primary pl-4 py-2 bg-accent/30 rounded-r">
                                {richContent.tagline}
                            </p>
                        )}

                        {/* 🎯 Section 2: Key Information (Dynamic) */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
                            <div className="flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-primary" />
                                <span className="text-base">
                                    <span className="font-semibold text-foreground">{webinarDetails.date}</span>
                                    <span className="text-sm"> • {webinarDetails.time}</span>
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <Users className="h-5 w-5 text-primary" />
                                <span className="text-sm">Unlimited seats available</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <User className="h-5 w-5 text-primary" />
                                <span className="text-sm">Moderated by <span className="font-medium text-foreground">{webinarDetails.moderator}</span></span>
                            </div>
                        </div>

                        {/* 🎯 Section 3: Rich Description Content */}
                        <div className="space-y-6">
                            {richContent?.sections.map((section, idx) => (
                                <div key={idx} className="space-y-3">
                                    <h4 className={`font-bold ${section.list ? 'text-primary' : 'text-foreground'}`}>
                                        {section.heading}
                                    </h4>
                                    {/* Direct Content */}
                                    {section.content && <p className="text-sm text-muted-foreground">{section.content}</p>}

                                    {/* List Content */}
                                    {section.list && (
                                        <ul className="space-y-2">
                                            {section.list.map((item, itemIdx) => (
                                                <li key={itemIdx} className="flex items-start gap-3 text-sm text-foreground">
                                                    {/* Using CheckCircle for 'Why Attend?' section, or a simple bullet */}
                                                    {section.useCheckIcon ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                                    ) : (
                                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                                                    )}
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                            {/* Fallback to simple description if rich content is missing */}
                            {!richContent && (
                                <p className="text-sm text-muted-foreground pt-4">{webinarDetails.details}</p>
                            )}
                        </div>

                        <DialogFooter className="pt-6">
                            <Button className="w-full" onClick={() => setShowForm(true)} data-testid="dialog-proceed-to-registration">
                                Register Now
                            </Button>
                        </DialogFooter>
                    </div>
                )}

                {/* --- Registration Form View (Stage 2) --- */}
                {showForm && (
                    <form onSubmit={handleSubmit} className="space-y-6 pt-2">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="reg-name">Full Name</Label>
                                <Input id="reg-name" placeholder="John Doe" value={regName} onChange={(e) => setRegName(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reg-email">Email Address</Label>
                                <Input id="reg-email" type="email" placeholder="you@example.com" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reg-phone">Phone Number</Label>
                                <Input id="reg-phone" placeholder="+91 98765 43210" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} required />
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground text-center">
                            By submitting, you agree to the webinar terms and conditions.
                        </p>

                        <DialogFooter>
                            <a href={externalRegistrationUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                                <Button type="submit" className="w-full" onClick={() => handleClose(false)} data-testid="dialog-confirm-register">
                                    Confirm & Register Now
                                </Button>
                            </a>
                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}