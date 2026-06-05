export interface ITestimonial {
    name: string;
    company: string;
    role: string;
    quote: string;
    rating: number;
}

export const TESTIMONIALS: ITestimonial[] = [
    {
        name: 'Sarah Mitchell',
        company: 'Sugi Sushi',
        role: 'Restaurant Owner',
        quote: 'El Hanafi transformed our online presence completely. The website he built for Sugi Sushi is stunning — our customers constantly compliment the design and ease of use. Truly world-class work.',
        rating: 5,
    },
    {
        name: 'Youssef Amrani',
        company: 'Monaliza House',
        role: 'Creative Director',
        quote: 'Working with Abbaali was an exceptional experience. He understood our brand vision immediately and delivered a website that exceeded all expectations. The animations and attention to detail are remarkable.',
        rating: 5,
    },
    {
        name: 'Karim Benjelloun',
        company: 'Diamont Aris Meubles',
        role: 'Founder & CEO',
        quote: 'Professional, responsive, and incredibly talented. The furniture showcase website he built drives real results — our online inquiries increased by 40% within the first month of launch.',
        rating: 5,
    },
    {
        name: 'Nirrayas',
        company: 'Creative Professional',
        role: 'Designer',
        quote: 'Abbaali created a portfolio experience that truly represents who I am. The motion design and interactive elements set it apart from anything I have seen. Absolutely brilliant execution.',
        rating: 5,
    },
];
