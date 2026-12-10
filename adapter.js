/**
 * Contrato do repositório. Implemente este módulo para o banco escolhido.
 * Não existe banco conectado nesta entrega. A API falha de forma segura (503)
 * até que DATABASE_ADAPTER_MODULE aponte para um adaptador real.
 *
 * Métodos esperados:
 * findUserByEmail(email)
 * findUserById(id)
 * createSession({ userId, tokenHash, expiresAt })
 * findSessionByTokenHash(tokenHash)
 * revokeSessionByTokenHash(tokenHash)
 * listMembers()
 * createMember({ fullName, email, status })
 * getMemberForUser(userId)
 * listChargesForMember(memberId)
 * listCharges()
 * createCharge({ memberId, referenceMonth, amountCents, dueDate })
 * recordPayment({ chargeId, paidAt, amountCents, recordedBy })
 */
export function unavailableAdapter() {
  const fail = async () => { throw new Error("DATABASE_ADAPTER_NOT_CONFIGURED"); };
  return new Proxy({}, { get: () => fail });
}
