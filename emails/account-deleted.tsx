import { Link, Text } from '@react-email/components';
import { PostOrderFooter, PRIVACY_URL, styles, v } from './components/PostOrderComponents';
import { SwapperLayout } from './components/SwapperLayout';

// Sent right after the user asks to delete the account. The account is blocked
// at that moment, but the user row stays until `retainedUntil`: 1 month after the
// request or after the last Event the user traded, whichever is later. An open
// Payout can move the deletion further, so the date is always "nejméně do".
//
// There is no "create a new account" link on purpose. The kept row still holds the
// email, phone and bank account, so a new account with them fails until the deletion.
interface AccountDeletedEmailProps {
    retainedUntil?: string;
}

export const AccountDeletedEmail = (props: AccountDeletedEmailProps) => {
    const retainedUntil = v(props.retainedUntil, 'retainedUntil');

    return (
        <SwapperLayout previewText="Které údaje si zatím necháváme a kdy je smažeme.">
            <Text style={styles.heading}>Tvůj účet je zrušený</Text>

            <Text style={styles.paragraph}>
                Už se do něj nepřihlásíš. Neprodané vstupenky jsme stáhli z nabídky a novinky ti posílat nebudeme.
            </Text>

            <Text style={styles.paragraph}>
                <strong>Tvoje údaje si necháme nejméně do {retainedUntil}.</strong> Jde o jméno, kontakty, bankovní účet
                a ověření identity. Potřebujeme je, kdyby se objevil problém se vstupenkou z tvého nákupu nebo prodeje.
                Pokud ti ještě máme poslat peníze za prodané vstupenky, smažeme údaje až potom. Nemusíš nic dělat.
            </Text>

            <Text style={styles.paragraph}>
                Záznamy o transakcích a faktury musíme ze zákona uchovávat déle. Podrobnosti najdeš v{' '}
                <Link style={styles.anchor} href={PRIVACY_URL}>
                    zásadách zpracování osobních údajů
                </Link>
                .
            </Text>

            <Text style={styles.paragraph}>
                <strong>Chceš se vrátit, nebo žádost nepřišla od tebe?</strong> Odpověz na tento e-mail. Nový účet se
                stejným e-mailem, telefonem nebo bankovním účtem si do smazání údajů nezaložíš.
            </Text>

            <PostOrderFooter audience="buyer" />
        </SwapperLayout>
    );
};

AccountDeletedEmail.PreviewProps = {
    retainedUntil: '15.07.2027',
} satisfies AccountDeletedEmailProps;

export default AccountDeletedEmail;
