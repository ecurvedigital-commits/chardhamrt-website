// @manual — hand-converted (reading progress bar of the original page <script>)

/* Thin bar at the top of the policy showing how much has been read (0–100). */
export default function CrProgressTrack({ progress }) {
  return (
    <div className="cr-progress-track" aria-hidden="true">
      <div className="cr-progress-bar" id="crPrivacyProgress" style={{ width: progress + '%' }}></div>
    </div>
  );
}
