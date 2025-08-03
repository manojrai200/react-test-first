import { useState, useEffect } from 'react';
import peopleData from './data.json';
import styles from './PeopleManager.module.css';

function PeopleManager() {
  // State for people list
  const [people, setPeople] = useState([]);
  
  // State for form inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // State for editing
  const [editingId, setEditingId] = useState(null);
  
   // State for search
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for show/hide list
  const [showList, setShowList] = useState(true);


  // Load initial data
  useEffect(() => {
    setPeople(peopleData);
  }, []);

  // TODO: Implement search filtering
  const filteredPeople = people.filter(person =>
  person.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form submission (Add or Update)
  const handleSubmit = (e) => {
      e.preventDefault()
    
    if (!name.trim() || !phone.trim()) {
      alert('Please fill in both name and phone fields');
      return;
    }

    if (editingId) {
      // TODO: Update existing person
      const newList = people.map(person => {
        if(person.id === editingId){
          return {
            "id": editingId,
            "name": name,
            "phone": phone,
          }
        }else {
          return person;
        }
      })

      setPeople(newList)

    } else {
      // TODO: Add new person
      const newPerson = {
        "id": people.length + 1,
        "name": name,
        "phone": phone,
      }
      setPeople([newPerson, ...people])
    }

    // Clear form
    setName('');
    setPhone('');
  };

  // Handle edit button click
  const handleEdit = (id) => {
    // TODO: Handle edit button click
    const [person] = people.filter(person => person.id === id)
    setName(person.name);
    setPhone(person.phone);
    setEditingId(id);
  };

  // Handle delete button click
  const handleDelete = (id) => {
    // TODO: Handle delete button click
    const newList = people.filter(person => person.id !== id)
    setPeople(newList)
    
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setName('')
    setPhone('')
    setEditingId(null);

  };

  const toggleShow = () => {
    return showList ? setShowList(false) : setShowList(true)
  }
  
  
  return (
    <div className={styles.container}>
      {/* Left Panel - Inputs */}
      <div className={styles.leftPanel}>
        <h2 className={styles.title}>
        {editingId ? 'Edit Person' : 'Add Person'}        
        </h2>
        
        <input
        className={styles.input}
        type='text'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='Enter your name'

        />

        <input
        className={styles.input}
        value={phone}
        type='text'
        onChange={(e) => setPhone(e.target.value)}
        placeholder='Enter phone number'
          // code here... to add phone input
        />

        <button
        className={styles.buttonUpdate}
          // code here... to add add/update button
        onClick={handleSubmit}
        >
        {editingId ? 'Update' : 'Add'}
        </button>

        {editingId && (
          <button
            className={styles.button}
            onClick={handleCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Right Panel - People List */}
      <div className={styles.rightPanel}>
        <h2 className={styles.title}>People List</h2>
        
        {/* Show/Hide Toggle Button */}
        <button
          className={styles.toggleButton}
          onClick={toggleShow}
        >
           {showList ? 'Hide List' : 'Show List'}
        </button>

         {/* TODO: Implement Search Input */}
        <div className={styles.searchContainer}>
        <input
            type="text"
            className={styles.searchInput}
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
           // code here... to add search input
          />

        </div>

        {/* People List */}
        {showList && (
          <ul className={styles.peopleList}>
             {
             /* TODO: Add your list rendering logic here */
             filteredPeople.filter(person => person ).map(current => {
              return(
                <li className={styles.personItem}>
                  <div className={styles.personInfo}>
                    <h3>{current.name}</h3>
                    <p>{current.phone}</p>
                  </div>
                  <div className={styles.personAction}>
                      <button className={styles.editButton} onClick={() => handleEdit(current.id)} >Edit</button>
                      <button className={styles.deleteButton} onClick={()=> handleDelete(current.id)}>Delete</button>
                  </div>
                </li>
              )
             })
             } 
            {/* 
              Requirements:
              1. Show "No people found" message when filteredPeople is empty , use noResults class for styling
              2. Map through filteredPeople to display each person
              3. Each person should show name and phone
              4. Add Edit and Delete buttons for each person
              5. Use the provided CSS classes for styling (personItem, personInfo, personName, personPhone, personActions, editButton, deleteButton)

            */
            }
          </ul>
        )}
      </div>
    </div>
  );
}

export default PeopleManager;