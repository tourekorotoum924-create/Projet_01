import { useEffect, useState } from "react"
import QRCode from "qrcode"
import { SiraLogo } from "../../../components/SiraLogo"
import { formatDate } from "../../../utils/format"
import type { Certificate } from "../types"
import "./CertificateSheet.css"

interface Props {
  certificate: Certificate
  holderName: string
  /** Appelé quand le QR code est dessiné : l'impression peut commencer */
  onReady: () => void
}

/** La feuille imprimée. */
const CertificateSheet = ({ certificate, holderName, onReady }: Props) => {
  const [qr, setQr] = useState<string | null>(null)
  const address = `${window.location.origin}/verifier/${certificate.certificateNumber}`

  useEffect(() => {
    let alive = true
    QRCode.toDataURL(address, { margin: 0, width: 360 })
      .then((url) => alive && setQr(url))
      .catch(() => undefined) // sans QR code, l'adresse écrite suffit
      .finally(() => alive && onReady())
    return () => {
      alive = false
    }
  }, [address, onReady])

  return (
    <div className="attestation-cadre">
      <div className="attestation">
        <div className="attestation-bord">
          <SiraLogo className="attestation-logo" />
          <h1>Attestation de réussite</h1>
          <p>La direction de Sira MathLab atteste que</p>
          <p className={holderName.length > 32 ? "attestation-nom long" : "attestation-nom"}>{holderName}</p>
          <p>a terminé toutes les leçons et réussi les quiz du cours</p>
          <p className="attestation-cours">{certificate.courseTitle ?? "Cours de Sira MathLab"}</p>
          <div className="attestation-pied">
            <div className="attestation-controle">
              {qr && <img src={qr} alt="QR code de vérification" />}
              <div>
                <p>
                  Attestation n° <strong>{certificate.certificateNumber}</strong>
                </p>
                <p>À vérifier sur {window.location.host}/verifier</p>
              </div>
            </div>
            <div className="attestation-signature">
              <p>Délivrée le {formatDate(certificate.issuedAt)}</p>
              <p>La direction de Sira MathLab</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CertificateSheet
