import { Button, Hr, Section, Text } from '@react-email/components';
import { v } from './components/PostOrderComponents';
import { SwapperLayout } from './components/SwapperLayout';

// Transactional: sent once per Listing that stays active without a sale for some time
// (the backend decides when). Three ways to sell faster: price, Instagram story, Facebook groups.
//
// `listingUrl` is the public Listing page (/udalosti/:eventId/:slug/nabidka/:listingId).
// Its owner sees "Upravit", "Sdílet na Facebook" and "Kopírovat odkaz" there.
// The web shows the first 5 Listings per ticket type: verified sellers first, then the lowest price.
interface SellerListingBoostEmailProps {
    eventName?: string;
    listingUrl?: string;
}

export const SellerListingBoostEmail = (props: SellerListingBoostEmailProps) => {
    const eventName = v(props.eventName, 'eventName');
    const listingUrl = v(props.listingUrl, 'listingUrl');

    const steps = [
        {
            title: 'Uprav cenu',
            body: 'Kupující vidí nejdřív jen 5 nejlevnějších nabídek, ostatní jsou skryté. Ověření prodejci mají přednost.',
        },
        {
            title: 'Označ @swapper.cz v Insta Story, přesdílíme',
            body: 'Přidej do ní screenshot nabídky s odkazem.',
        },
        {
            title: 'Pošli odkaz do facebookových skupin',
            body: 'Zkopíruj ho na stránce nabídky a vlož do skupin k akci.',
        },
    ];

    return (
        <SwapperLayout previewText="3 rychlé kroky, aby tvoji nabídku vidělo víc kupujících.">
            <Text style={heading}>Pojďme prodat tvoje vstupenky</Text>

            <Text style={paragraph}>
                Tvoje nabídka na <strong>{eventName}</strong> zatím nemá kupce. Zkus tyhle 3 kroky:
            </Text>

            {steps.map((step, index) => (
                <Section key={step.title} style={stepRow}>
                    <Text style={stepHeaderText}>
                        <span style={stepNumber}>{index + 1}</span>
                        <span style={stepTitle}>{step.title}</span>
                    </Text>
                    <Text style={stepBody}>{step.body}</Text>
                </Section>
            ))}

            <Section style={btnContainer}>
                <Button style={button} href={listingUrl}>
                    Otevřít moji nabídku
                </Button>
            </Section>

            <Hr style={hr} />

            <Text style={helpNote}>Něco nejde? Odpověz na tento e-mail.</Text>

            <Text style={signature}>
                Držím palce!
                <br />
                Jiří, zakladatel
            </Text>
        </SwapperLayout>
    );
};

export default SellerListingBoostEmail;

const heading = {
    color: '#242140',
    fontSize: '24px',
    fontWeight: '600',
    lineHeight: '32px',
    margin: '0 0 16px',
};

const paragraph = {
    color: '#242140',
    fontSize: '16px',
    lineHeight: '26px',
    margin: '0 0 24px',
    textAlign: 'left' as const,
};

const stepRow = {
    margin: '0 0 20px',
};

const stepHeaderText = {
    margin: '0 0 4px',
    lineHeight: '26px',
};

const stepNumber = {
    display: 'inline-block',
    width: '26px',
    height: '26px',
    marginRight: '12px',
    backgroundColor: '#8e84ff',
    color: '#ffffff',
    borderRadius: '9999px',
    fontSize: '14px',
    fontWeight: '700',
    lineHeight: '26px',
    textAlign: 'center' as const,
    verticalAlign: 'middle',
};

const stepTitle = {
    color: '#242140',
    fontSize: '16px',
    fontWeight: '700',
    verticalAlign: 'middle',
};

const stepBody = {
    color: '#4b4869',
    fontSize: '15px',
    lineHeight: '24px',
    margin: '0 0 0 38px',
    textAlign: 'left' as const,
};

const btnContainer = {
    textAlign: 'center' as const,
    margin: '32px 0 8px',
};

const button = {
    backgroundColor: '#241AA1',
    borderRadius: '9999px',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center' as const,
    display: 'block',
    padding: '12px 32px',
};

const hr = {
    borderColor: '#e6ebf1',
    margin: '32px 0 24px',
};

const helpNote = {
    color: '#6b6880',
    fontSize: '14px',
    lineHeight: '22px',
    margin: '0 0 16px',
    textAlign: 'left' as const,
};

const signature = {
    color: '#242140',
    fontSize: '16px',
    lineHeight: '26px',
    margin: '0',
};
