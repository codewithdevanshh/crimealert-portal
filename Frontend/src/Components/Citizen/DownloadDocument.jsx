export default function DownloadButton({ uuid }) {
  return <a href={`/api/complaints/${uuid}/download`} download>Download document</a>;
}
