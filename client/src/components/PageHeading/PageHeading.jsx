import '../../App.css';

export default function PageHeading({ children, as: Tag = 'h1', className = '' }) {
  return <Tag className={`op-heading ${className}`.trim()}>{children}</Tag>;
}
