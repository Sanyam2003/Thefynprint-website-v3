// components/WebinarCard.tsx

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, User, Clock } from "lucide-react";
import { Link } from "wouter";

interface WebinarCardProps {
    title: string;
    date: string;
    time: string;
    moderator: string;
    onRegisterClick: () => void; // Function to open the dialog
}

export default function WebinarCard({
                                        title,
                                        date,
                                        time,
                                        moderator,
                                        onRegisterClick,
                                    }: WebinarCardProps) {
    return (
        <Card className="hover-elevate transition-all duration-300 border-primary/10 hover:shadow-lg">
            <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 leading-snug">
                    {title}
                </h3>

                {/* Details Section */}
                <div className="space-y-2 text-base text-muted-foreground mb-6">
                    <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span>
              <span className="font-semibold text-foreground">{date}</span>
              <span className="text-sm"> • {time}</span>
            </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-primary" />
                        <span>Unlimited seats available</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-primary" />
                        <span>
              Moderated by <span className="font-medium text-foreground">{moderator}</span>
            </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                    <Button
                        className="flex-1"
                        onClick={onRegisterClick}
                        data-testid="button-register-webinar"
                    >
                        Register
                    </Button>
                    {/* Note: View all webinars link is now outside the individual card */}
                </div>
            </CardContent>
        </Card>
    );
}