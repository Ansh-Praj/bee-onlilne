import logoipsum from '../../assets/logoipsum.png'
import './logoipsum.css'

const Logoipsum = () => (
  <div className="logo-ticker container">
    {[1, 2, 3, 4, 5, 6].map((num) => (
      <div key={num} style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px'}}>
        <img src={logoipsum} alt="" />
      </div>
    ))}
  </div>
);

export default Logoipsum