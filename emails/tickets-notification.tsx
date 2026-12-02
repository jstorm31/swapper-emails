import { Button, Column, Hr, Link, Row, Section, Text } from '@react-email/components';
import { styles, v } from './components/PostOrderComponents';
import { SwapperLayout } from './components/SwapperLayout';

// Sent to every User who follows an Event (and has e-mail notifications on) when
// a seller publishes a new Listing on it. Backend: EmailService.sendTicketsNotification.
//
// The reader asked for this mail and is usually waiting for a sold-out Event, so
// motivation is high. The mail has one job: get them to the Listing fast. Event
// name first (subject + heading), one button, nothing else competing with it.
//
// "Stejné upozornění teď dostali všichni…" is true (one send to all followers)
// and tells the reader why speed matters, without a fake countdown.
//
// `ticketCountText` comes from the backend in the accusative: "vstupenku",
// "2 vstupenky", "5 vstupenek". The copy must read well with all three. It is used
// only in the inbox preview; the card shows the plain number (`ticketCount`).
// `listingUrl` is the public Listing page, with UTM params already added.
//
// The offer card shows what decides the click. `price` is per ticket and includes
// the service fee (Listing.totalPrice), so the buyer sees no surprise at checkout.
const NOTIFICATION_SETTINGS_URL = 'https://www.swapper.cz/notifikace';

interface TicketsNotificationEmailProps {
    eventName?: string;
    ticketCountText?: string;
    ticketCount?: string;
    price?: string;
    listingUrl?: string;
}

export const TicketsNotificationEmail = (props: TicketsNotificationEmailProps) => {
    const eventName = v(props.eventName, 'eventName');
    const ticketCountText = v(props.ticketCountText, 'ticketCountText');
    const ticketCount = v(props.ticketCount, 'ticketCount');
    const price = v(props.price, 'price');
    const listingUrl = v(props.listingUrl, 'listingUrl');

    return (
        <SwapperLayout previewText={`Někdo právě přidal ${ticketCountText} po ${price}. Upozornění dostali všichni, kdo akci sledují.`}>
            <Text style={styles.heading}>Nové vstupenky na {eventName}</Text>

            <Text style={lead}>
                Někdo právě přidal novou nabídku.
                <br />
                Stejné upozornění teď dostali všichni, kdo akci sledují.
            </Text>

            {/* Two columns, both left-aligned so label and value share one edge. */}
            <Section style={offerCard}>
                <Row>
                    <Column style={offerColumn}>
                        <Text style={offerLabel}>Cena za vstupenku</Text>
                        <Text style={offerValue}>{price}</Text>
                    </Column>
                    <Column style={offerColumn}>
                        <Text style={offerLabel}>Počet vstupenek</Text>
                        <Text style={offerValue}>{ticketCount}</Text>
                    </Column>
                </Row>
            </Section>

            <Section style={btnContainer}>
                <Button style={styles.button} href={listingUrl}>
                    Koupit vstupenky
                </Button>
            </Section>

            <Hr style={hr} />

            <Text style={footnote}>
                Tenhle e-mail ti chodí, protože sleduješ akci {eventName}. Upozornění vypneš v{' '}
                <Link style={footnoteLink} href={NOTIFICATION_SETTINGS_URL}>
                    nastavení notifikací
                </Link>{' '}
                po přihlášení.
            </Text>
        </SwapperLayout>
    );
};

TicketsNotificationEmail.PreviewProps = {
    eventName: 'Monstercat Uncaged',
    ticketCountText: '2 vstupenky',
    ticketCount: '2',
    price: '1 250 Kč',
    listingUrl: 'https://www.swapper.cz/udalosti/4/monstercat-uncaged/nabidka/12345',
} satisfies TicketsNotificationEmailProps;

export default TicketsNotificationEmail;

const lead = {
    ...styles.paragraph,
    textAlign: 'center' as const,
    margin: '0 0 28px',
};

const offerCard = {
    backgroundColor: '#F3F1FF',
    borderRadius: '8px',
    padding: '20px 24px',
    margin: '0 0 28px',
};

const offerColumn = {
    width: '50%',
    verticalAlign: 'top' as const,
    textAlign: 'left' as const,
};

const offerLabel = {
    color: '#6b7280',
    fontSize: '13px',
    lineHeight: '20px',
    margin: '0 0 2px',
};

const offerValue = {
    color: '#242140',
    fontSize: '22px',
    fontWeight: '700' as const,
    lineHeight: '28px',
    margin: '0',
};

const btnContainer = {
    textAlign: 'center' as const,
    margin: '0 0 8px',
};

const hr = {
    borderColor: '#e6ebf1',
    margin: '32px 0 20px',
};

const footnote = {
    color: '#6b7280',
    fontSize: '13px',
    lineHeight: '20px',
    margin: '0',
    textAlign: 'center' as const,
};

const footnoteLink = {
    color: '#6b7280',
    textDecoration: 'underline',
};
