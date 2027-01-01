import type { IconType } from "react-icons"
import {
  LuAward,
  LuBadgeCheck,
  LuBookOpen,
  LuBuilding2,
  LuFileText,
  LuGraduationCap,
  LuHouse,
  LuInfo,
  LuLandmark,
  LuLightbulb,
  LuMail,
  LuMessageSquareText,
  LuNewspaper,
  LuPresentation,
  LuRotateCcw,
  LuSchool,
  LuSettings,
  LuShieldCheck,
  LuTrophy,
  LuUsers,
  LuUsersRound,
  LuWallet,
  LuTag,
} from "react-icons/lu"

export interface NavItem {
  to: string
  label: string
  icon: IconType
  /** Actif seulement sur l'adresse exacte (l'accueil, sinon il serait toujours actif) */
  end?: boolean
}

export interface NavSection {
  id: string
  title: string
  items: NavItem[]
}

interface Droits {
  isAuthenticated: boolean
  isInstructor: boolean
  isAdmin: boolean
  /** direction d'une école sous licence */
  isDirector?: boolean
}

/** Onglets du bandeau latéral selon le rôle : chaque fonctionnalité de la plateforme y a sa place. */
export function sectionsDeNavigation({ isAuthenticated, isInstructor, isAdmin, isDirector = false }: Droits): NavSection[] {
  const sections: NavSection[] = [
    {
      id: "apprendre",
      title: "Apprendre",
      items: [
        { to: "/", label: "Accueil", icon: LuHouse, end: true },
        { to: "/courses", label: "Cours", icon: LuBookOpen },
        ...(isAuthenticated
          ? [
              { to: "/my-learning", label: "Mon apprentissage", icon: LuGraduationCap },
              { to: "/tutoriels", label: "Tutoriels pas à pas", icon: LuLightbulb },
              { to: "/sujets-bac", label: "Sujets de bac", icon: LuFileText },
              { to: "/retravailler", label: "À retravailler", icon: LuRotateCcw },
              { to: "/progress", label: "Ma progression", icon: LuTrophy },
              { to: "/certificates", label: "Mes attestations", icon: LuAward },
              // Les enseignants gèrent leurs classes depuis « Enseigner »
              ...(isInstructor ? [] : [{ to: "/classes", label: "Mes classes", icon: LuUsersRound }]),
            ]
          : []),
      ],
    },
  ]

  if (isAuthenticated) {
    sections.push({
      id: "compte",
      title: "Mon compte",
      items: [
        { to: "/payments", label: "Paiements", icon: LuWallet },
        // Le bilan du dimanche concerne les élèves (et leurs parents)
        ...(isInstructor ? [] : [{ to: "/parents", label: "Bilan aux parents", icon: LuMessageSquareText }]),
        { to: "/security", label: "Sécurité", icon: LuShieldCheck },
      ],
    })
  }

  if (isInstructor) {
    sections.push({
      id: "enseigner",
      title: "Enseigner",
      items: [
        { to: "/studio", label: "Espace formateur", icon: LuPresentation },
        { to: "/enseigner/classes", label: "Classes et suivi", icon: LuSchool },
        ...(isDirector ? [{ to: "/ecole", label: "Mon école", icon: LuBuilding2 }] : []),
      ],
    })
  }

  if (isAdmin) {
    sections.push({
      id: "admin",
      title: "Administration",
      items: [
        { to: "/admin/users", label: "Utilisateurs", icon: LuUsers },
        { to: "/admin/payments", label: "Paiements à confirmer", icon: LuBadgeCheck },
        { to: "/admin/ecoles", label: "Écoles et licences", icon: LuLandmark },
        { to: "/admin/site", label: "Site", icon: LuSettings },
      ],
    })
  }

  sections.push({
    id: "site",
    title: "Sira Mathlab",
    items: [
      { to: "/blog", label: "Blog", icon: LuNewspaper },
      { to: "/about", label: "À propos", icon: LuInfo },
      { to: "/tarifs", label: "Tarifs", icon: LuTag },
      { to: "/contact", label: "Contact", icon: LuMail },
    ],
  })

  return sections
}
