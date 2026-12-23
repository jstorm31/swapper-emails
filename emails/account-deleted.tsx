import { Link, Text } from '@react-email/components';
import { PostOrderFooter, PRIVACY_URL, styles } from './components/PostOrderComponents';
import { SwapperLayout } from './components/SwapperLayout';

// Sent right after the user asks to delete the account. The account is blocked
// at that moment, but the user row stays until `retainedUntil`: 1 month after the
// request or after the last Event the user traded, whichever is later. An open
// Payout can move the deletion further, so the date is always "nejméně do".
//
// A backend that does not send `retainedUntil` keeps the row for at least one
// month, so the {{else}} text is true for it too.
//
// There is no "create a new account" link on purpose. The kept row still holds the
// email, phone and bank account, so a new account with them fails until the deletion.
interface AccountDeletedEmailProps {
    retainedUntil?: string;
}

export const AccountDeletedEmail = ({ retainedUntil }: AccountDeletedEmailProps) => {
    const retention = retainedUntil
        ? `nejméně do ${retainedUntil}`
        : '{{#if retainedUntil}}nejméně do {{retainedUntil}}{{else}}nejméně měsíc{{/if}}';

    return (
        <SwapperLayout previewText="Které údaje si zatím necháváme a kdy je smažeme.">
            <Text style={styles.heading}>Tvůj účet je zrušený</Text>

            <Text style={styles.paragraph}>
                Už se do něj nepřihlásíš a neprodané vstupenky jsme stáhli z nabídky.
            </Text>

            <Text style={styles.paragraph}>
                <strong>Tvoje údaje si necháme {retention}</strong>, kdyby se objevil problém s některou vstupenkou. Jde
                o jméno, kontakty, bankovní účet a ověření identity. Pokud ti ještě máme poslat peníze za prodané
                vstupenky, smažeme údaje až potom.
            </Text>

            <Text style={styles.paragraph}>
                Faktury a záznamy o transakcích musíme ze zákona uchovávat déle. Víc najdeš v{' '}
                <Link style={styles.anchor} href={PRIVACY_URL}>
                    zásadách zpracování osobních údajů
                </Link>
                .
            </Text>

            <Text style={styles.paragraph}>
                Pokud se chceš vrátit nebo žádost nepřišla od tebe, odpověz na tento e-mail.
            </Text>

            <PostOrderFooter audience="buyer" />
        </SwapperLayout>
    );
};

AccountDeletedEmail.PreviewProps = {
    retainedUntil: '15.07.2027',
} satisfies AccountDeletedEmailProps;

export default AccountDeletedEmail;
