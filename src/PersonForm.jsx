import { Form, Field } from 'react-final-form'
import axios from 'axios'

const inputStyle = {
  padding: '12px 15px',
  fontSize: '15px',
  borderRadius: '8px',
  border: '1px solid #226d40', 
  backgroundColor: '#226d40',   
  color: 'white',               
  width: '100%',
  boxSizing: 'border-box',
  marginTop: '5px',
  outline: 'none'
};

const PersonForm = ({ onPersonAdded }) => {
  
  const onSubmit = async (values) => {
    try {
      await axios.post('http://localhost:8080/api/persons', values);
      alert('Person saved');
      onPersonAdded(); 
    } catch (error) {
      console.error("Error saving to DB:", error);
      alert('Database could not be saved');
    }
  };

  return (
    <div style={{ padding: '10px' }}>
      <h3 style={{ color: '#226d41', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
        Add New Person
      </h3>
      
      <Form onSubmit={onSubmit} render={({ handleSubmit, form }) => (
        <form onSubmit={async (e) => { 
          await handleSubmit(e); 
          form.reset(); 
        }}>
          

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '20px' 
          }}>
            <Field name="firstName" component="input" placeholder="First Name" style={inputStyle} />
            <Field name="lastName" component="input" placeholder="Last Name" style={inputStyle} />
            <Field name="birthDate" component="input" type="date" style={inputStyle} />
            <Field name="nationality" component="input" placeholder="Nationality" style={inputStyle} />
            <Field name="email" component="input" type="email" placeholder="Email" style={inputStyle} />
            <Field name="phoneNumber" component="input" placeholder="Phone Number" style={inputStyle} />
            <Field name="street" component="input" placeholder="Street" style={inputStyle} />
            <Field name="streetNumber" component="input" placeholder="Street Number" style={inputStyle} />
            
            <div style={{ gridColumn: 'span 2' }}>
              <Field name="city" component="input" placeholder="City" style={inputStyle} />
            </div>
          </div>

          <button 
            type="submit" 
            style={{ 
              marginTop: '30px', 
              padding: '15px', 
              backgroundColor: '#226d41', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              width: '100%',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#226d41'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#219150'}
          >
            Save to Database
          </button>
        </form>
      )} />
    </div>
  );
};

export default PersonForm;