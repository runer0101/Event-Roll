import prisma from '@/lib/prisma'
import { isDemoOwner } from '@/lib/demo'

type SessionLike = {
  role?: string
  email?: string | null
  organizationId: string
}

/**
 * Decide whether a session belongs to the public demo organization.
 *
 * The demo organizer is recognized by its published email. A staff session
 * carries no email at all (the staff JWT has no email claim), so for staff the
 * organization is resolved through its owner instead of trusting an email
 * claim that is not there. Without this lookup a staff session could edit the
 * shared demo with the published staff code.
 */
export async function isDemoSession(user: SessionLike): Promise<boolean> {
  if (user.role === 'OWNER') return isDemoOwner({ email: user.email ?? '' })

  const organization = await prisma.organization.findUnique({
    where: { id: user.organizationId },
    select: { owner: { select: { email: true } } },
  })
  return organization ? isDemoOwner({ email: organization.owner.email }) : false
}
