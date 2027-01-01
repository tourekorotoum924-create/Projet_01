import { Badge, Button, Flex, HStack, NativeSelect, Text } from "@chakra-ui/react"
import type { Role, User } from "../../../types"
import { useCorrectHolderNameMutation } from "../../certificates/certificatesApi"
import { getErrorMessage } from "../../../app/api/errors"
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import {
  useDeleteUserMutation,
  useResetUserTwoFactorMutation,
  useSetUserActiveMutation,
  useUpdateUserRoleMutation,
} from "../usersApi"

const ROLE_LABELS: Record<Role, string> = {
  student: "Étudiant",
  instructor: "Formateur",
  admin: "Administrateur",
}

const UserRow = ({ user }: { user: User }) => {
  const [updateRole, { isLoading: updating }] = useUpdateUserRoleMutation()
  const [setActive, { isLoading: toggling }] = useSetUserActiveMutation()
  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation()
  const [resetTwoFactor, { isLoading: resetting }] = useResetUserTwoFactorMutation()
  const [correctName, { isLoading: renaming }] = useCorrectHolderNameMutation()

  const askName = async () => {
    const fullName = window.prompt(`Nom imprimé sur les attestations de ${user.username} :`, user.fullName ?? "")
    if (!fullName?.trim()) return
    try {
      await correctName({ userId: user.id, fullName }).unwrap()
    } catch (err) {
      window.alert(getErrorMessage(err as FetchBaseQueryError))
    }
  }

  return (
    <Flex
      align="center"
      justify="space-between"
      gap="4"
      wrap="wrap"
      borderWidth="1px"
      borderRadius="md"
      p="4"
    >
      <div>
        <Text fontWeight="medium">{user.username}</Text>
        <Text fontSize="sm" color="fg.muted">
          {[user.email, user.phone].filter(Boolean).join(" · ") || "—"}
        </Text>
        {user.fullName && <Text fontSize="sm">Attestations : {user.fullName}</Text>}
      </div>

      <HStack gap="3" wrap="wrap">
        <Badge colorPalette={user.active ? "green" : "gray"}>
          {user.active ? "Actif" : "Inactif"}
        </Badge>
        {user.twoFactorEnabled && <Badge colorPalette="blue">2FA</Badge>}

        <NativeSelect.Root size="sm" width="40" disabled={updating}>
          <NativeSelect.Field
            value={user.role}
            onChange={(e) =>
              updateRole({ id: user.id, role: e.currentTarget.value as Role })
            }
          >
            {(Object.keys(ROLE_LABELS) as Role[]).map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <Button
          size="sm"
          variant="outline"
          loading={toggling}
          onClick={() => setActive({ id: user.id, active: !user.active })}
        >
          {user.active ? "Désactiver" : "Activer"}
        </Button>

        {user.fullName && (
          <Button size="sm" variant="outline" loading={renaming} onClick={askName}>
            Corriger le nom
          </Button>
        )}

        {user.twoFactorEnabled && (
          <Button
            size="sm"
            variant="outline"
            loading={resetting}
            onClick={() => {
              if (window.confirm(`Désactiver la double authentification de ${user.username} (téléphone perdu) ?`))
                resetTwoFactor(user.id)
            }}
          >
            Réinitialiser la 2FA
          </Button>
        )}

        <Button
          size="sm"
          variant="outline"
          colorPalette="red"
          loading={deleting}
          onClick={() => {
            if (window.confirm(`Supprimer ${user.username} ?`)) deleteUser(user.id)
          }}
        >
          Supprimer
        </Button>
      </HStack>
    </Flex>
  )
}

export default UserRow
