import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
// NOTE: Assuming this is the correct path for your image.
import collaborationImage from "@/assets/collaboration.png";

// ... (Keep the 'faqs' array content the same as before) ...
const faqs = [
    {
        question: "What is Thefynprint?",
        answer: "Thefynprint is a personal finance platform aiming to educate and inform investors about all things related to their money such as mutual funds, NPS, insurance, loans, credit cards, EPF, small saving schemes and global investing."
    },
    {
        question: "Who is part of the Thefynprint Team?",
        answer: "Thefynprint is headed by Neil Borate, former Personal Finance Editor at Mint. Neil has approximately 10 years experience writing about personal finance including leading websites such as Value Research. He has degrees in Law and Economics and has passed the CFA Level 1 exam. Neil will be assisted by a team of financial journalists from diverse backgrounds dedicated to the goal of investor awareness and education."
    },
    {
        question: "Why should I read Thefynprint?",
        answer: "You should read Thefynprint in order to get content and information that is: Deeply researched and based on quantitative and qualitative data, Unbiased and unaffected by commercial considerations, Non clickbaity and focused more on problem solving."
    },
    {
        question: "What will I not get on Thefynprint?",
        answer: "If you are looking for stock tips or trading calls, Thefynprint is not for you."
    },
    {
        question: "What is the philosophy of Thefynprint?",
        answer: "At Thefynprint, we believe personal finance should be transparent and accessible. We demystify the fine print that others miss, providing not just guidance but hands-on assistance. Our mission is to empower you with genuine solutions and the education you need."
    },
    {
        question: "Can I contribute to/write for Thefynprint?",
        answer: "Yes, you can. Drop a mail with a few paragraphs about yourself and the subject you wish to write on. Generally, our guest columns will be 800 words and accompanied by data through a table or chart. These columns are a matter of editorial discretion. You cannot 'pay' for them - we will accept or reject them on merits. You can drop a mail to Editor@thefynprint.com"
    },
    {
        question: "Can I partner with Thefynprint?",
        answer: "Yes, you can. We will look to find appropriate business partners in various financial domains such as tax advisory, wealth management, insurance, mutual funds, international investing and others. Drop a mail at Editor@thefynprint.com."
    },
    {
        question: "Who owns Thefynprint?",
        answer: "Thefynprint is owned by Finright Technologies, a personal finance solutions company. Finright currently focuses on EPF and may solve other pain-points in the future."
    },
    {
        question: "Will Thefynprint do paid content?",
        answer: "No. Although Thefynprint may enter into brand sponsorship agreements, these will be transparently disclosed and labelled appropriately. However all sponsors/partners are notified that editorial content cannot be influenced by these tie-ups."
    },
    {
        question: "Is Thefynprint regulated by Sebi?",
        answer: "No. As a media and financial education platform, Thefynprint is not regulated by Sebi. Thefynprint does not and will not deliver investment advice on any securities regulated by Sebi for consideration. Any content on Thefynprint is for educational purposes only and should not be construed as investment advice. Readers are strongly encouraged to seek advice from a Sebi Registered Investment Advisor (RIA) before making an investment decision. Thefynprint may deliver general education and guidance on topics such as retirement planning, insurance, credit cards, loans, international investing."
    }
];

const FAQSection = () => {
    return (
        // New background uses 'primary/5' for a bold theme-aware section color
        <section className="py-24 px-4 sm:px-6 bg-primary/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Header Column (Left Side) */}
                    <div className="lg:sticky lg:top-12">
                        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
                            <span className="text-primary">Clarity</span> on your questions
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8">
                            Everything you need to know about Thefynprint's mission, team, and content philosophy.
                        </p>

                        {/* Image is placed here for better visual flow on desktop */}
                        <div className="relative mt-8 hidden lg:block">
                            <img
                                src={"https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1974&auto=format&fit=crop"}
                                alt="FAQ and Team Collaboration"
                                className="w-full rounded-2xl shadow-xl border border-border/50"
                            />
                        </div>
                        <p className="mt-8 text-base text-muted-foreground">
                            Have more questions? Contact our editorial team directly.
                            <br/>
                            <a href="mailto:Editor@thefynprint.com" className="text-primary hover:text-primary/70 font-semibold transition-colors">Editor@thefynprint.com</a>
                        </p>
                    </div>

                    {/* FAQ Accordion Column (Right Side) */}
                    <div className="w-full">
                        {/* Card provides a clean, elevated container */}
                        <Card className="bg-background border shadow-2xl p-4 sm:p-6">
                            <Accordion type="single" collapsible className="w-full space-y-2">
                                {faqs.map((faq, index) => (
                                    <AccordionItem
                                        key={index}
                                        value={`item-${index}`}
                                        // Remove individual item borders, let the Card border handle it
                                        className="border-b-0 rounded-lg overflow-hidden transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        <AccordionTrigger
                                            className="px-4 sm:px-6 py-4 rounded-lg text-lg font-semibold

                      /* 🛑 Improved Hover Contrast */
                      hover:bg-accent/30 text-foreground"
                                        >
                                            <span className="flex-1 text-left">{faq.question}</span>
                                        </AccordionTrigger>

                                        <AccordionContent
                                            className="px-4 sm:px-6 pb-6 pt-0 text-base text-muted-foreground bg-accent/10"
                                        >
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;