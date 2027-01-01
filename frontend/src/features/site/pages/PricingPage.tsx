import { useState, type FormEvent } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Badge, Button, Field, Heading, Input, List, SimpleGrid, Stack, Text, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { formatPrice } from "../../../utils/format"
import { licenceQuote, perStudentPerMonth } from "../offers"
import { useGetOffersQuery, useRequestLicenceMutation } from "../siteApi"
import type { Offers } from "../types"

/** Carte d'une formule : titre, prix, ce qu'elle comprend, bouton d'action. */
const OfferCard = ({
  title,
  badge,
  price,
  unit,
  points,
  children,
}: {
  title: string
  badge?: string
  price: string
  unit: string
  points: string[]
  children: React.ReactNode
}) => (
  <Stack gap="4" borderWidth="1px" borderRadius="lg" p="5" justify="space-between">
    <Stack gap="3">
      <Stack gap="1">
        <Heading as="h3" size="lg">
          {title} {badge && <Badge colorPalette="teal">{badge}</Badge>}
        </Heading>
        <Text fontSize="2xl" fontWeight="bold">
          {price}{" "}
          <Text as="span" fontSize="md" fontWeight="normal" color="fg.muted">
            {unit}
          </Text>
        </Text>
      </Stack>
      <List.Root gap="1" ps="4">
        {points.map((p) => (
          <List.Item key={p}>{p}</List.Item>
        ))}
      </List.Root>
    </Stack>
    {children}
  </Stack>
)

/** Formulaire de demande de licence, avec le devis calculé pendant la saisie. */
const LicenceForm = ({ offers }: { offers: Offers }) => {
  const { pricePerStudent, minSeats } = offers.licence
  const [send, { isLoading, error, data }] = useRequestLicenceMutation()
  const [form, setForm] = useState({
    school: "",
    city: "",
    contactName: "",
    phone: "",
    email: "",
    students: String(minSeats),
    message: "",
    website: "",
  })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const quote = licenceQuote(Number(form.students), pricePerStudent, minSeats)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send({ ...form, email: form.email || undefined, students: Number(form.students) }).catch(() => undefined)
  }

  if (data?.success) {
    return (
      <Alert.Root status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Demande envoyée</Alert.Title>
          <Alert.Description>
            Devis : {data.quote.seats} places, soit {formatPrice(data.quote.total, offers.currency)} par an. Nous vous
            appelons pour préparer la licence et l'essai de votre établissement.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  return (
    <form onSubmit={onSubmit}>
      <Stack gap="3">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
          <Field.Root required>
            <Field.Label>Établissement</Field.Label>
            <Input value={form.school} minLength={2} maxLength={120} onChange={set("school")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Ville</Field.Label>
            <Input value={form.city} maxLength={80} onChange={set("city")} />
          </Field.Root>
          <Field.Root required>
            <Field.Label>Votre nom et fonction</Field.Label>
            <Input value={form.contactName} maxLength={80} onChange={set("contactName")} />
          </Field.Root>
          <Field.Root required>
            <Field.Label>Téléphone</Field.Label>
            <Input type="tel" value={form.phone} minLength={6} maxLength={20} onChange={set("phone")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>E-mail</Field.Label>
            <Input type="email" value={form.email} onChange={set("email")} />
          </Field.Root>
          <Field.Root required>
            <Field.Label>Nombre d'élèves</Field.Label>
            <Input type="number" min={1} max={5000} value={form.students} onChange={set("students")} />
            <Field.HelperText>
              {quote.seats} places facturées : {formatPrice(quote.total, offers.currency)} par an
            </Field.HelperText>
          </Field.Root>
        </SimpleGrid>
        <Field.Root>
          <Field.Label>Message (classes concernées, date souhaitée…)</Field.Label>
          <Textarea rows={3} maxLength={1000} value={form.message} onChange={set("message")} />
        </Field.Root>
        {/* Champ piège : invisible pour les humains, rempli par les robots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px" }}
          value={form.website}
          onChange={set("website")}
        />
        <ErrorAlert error={error} title="Envoi impossible" />
        <Button type="submit" alignSelf="start" loading={isLoading}>
          Demander un devis
        </Button>
      </Stack>
    </form>
  )
}

const PricingPage = () => {
  const { isAuthenticated } = useCurrentUser()
  const { data: offers, isLoading, isError } = useGetOffersQuery()

  if (isLoading) return <PageLoader />
  if (isError || !offers) return <Text color="fg.error">Impossible de charger les tarifs. Vérifie ta connexion.</Text>

  const { passBac, subscription, licence, currency } = offers
  const none = !passBac.available && !subscription.available && !licence.available
  // Sans compte, l'achat commence par l'inscription ; la page de connexion ramène ensuite ici
  const accountFirst = (to: string) => (isAuthenticated ? to : "/register")

  return (
    <Stack gap="8">
      <Stack gap="2" maxW="3xl">
        <Heading as="h2" size="2xl">
          Tarifs
        </Heading>
        <Text color="fg.muted">
          Trois façons d'accéder à Sira MathLab. Paiement par Orange Money ou Moov Money, sans carte bancaire et sans
          renouvellement automatique : un rappel est envoyé avant chaque échéance.
        </Text>
      </Stack>

      {none && <Text color="fg.muted">Les formules payantes seront bientôt proposées.</Text>}

      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        {passBac.available && (
          <OfferCard
            title="Pass Bac"
            badge="Terminale C"
            price={formatPrice(passBac.price, currency)}
            unit="une seule fois"
            points={[
              `${passBac.subjects} sujets complets, notés sur 20`,
              "Corrigés détaillés, indices et réponses vérifiées",
              "Mode examen chronométré et version imprimable",
              "Accès sans limite de durée",
            ]}
          >
            <Button asChild colorPalette="teal">
              <RouterLink to={accountFirst(`/courses/${passBac.courseId}`)}>Acheter le Pass Bac</RouterLink>
            </Button>
          </OfferCard>
        )}

        {subscription.available && (
          <OfferCard
            title="Abonnement"
            price={formatPrice(subscription.price, currency)}
            unit={`pour ${subscription.periodDays} jours`}
            points={[
              "Tous les cours payants et leurs exercices",
              passBac.available ? "La banque de sujets de bac comprise" : "La banque de sujets de bac dès sa sortie",
              "Bilan hebdomadaire envoyé au parent, s'il l'accepte",
              "S'arrête seul à la fin de la période",
            ]}
          >
            <Button asChild variant="outline">
              <RouterLink to={accountFirst("/payments")}>S'abonner</RouterLink>
            </Button>
          </OfferCard>
        )}

        {licence.available && (
          <OfferCard
            title="Licence école"
            price={formatPrice(licence.pricePerStudent, currency)}
            unit="par élève et par an"
            points={[
              `Soit environ ${formatPrice(perStudentPerMonth(licence.pricePerStudent), currency)} par élève et par mois de classe`,
              "Tous les cours et la banque de sujets pour vos élèves",
              "Classes, suivi des élèves par les enseignants, import par fichier",
              `À partir de ${licence.minSeats} places (${formatPrice(licence.minSeats * licence.pricePerStudent, currency)} par an)`,
            ]}
          >
            <Button asChild variant="outline">
              <a href="#licence">Demander un devis</a>
            </Button>
          </OfferCard>
        )}
      </SimpleGrid>

      {licence.available && (
        <Stack gap="3" id="licence" maxW="3xl">
          <Heading as="h3" size="lg">
            Demande de licence pour un établissement
          </Heading>
          <Text color="fg.muted">
            Laissez vos coordonnées : nous vous appelons pour un essai d'un mois avec une classe, puis la licence de
            l'année.
          </Text>
          <LicenceForm offers={offers} />
        </Stack>
      )}
    </Stack>
  )
}

export default PricingPage
