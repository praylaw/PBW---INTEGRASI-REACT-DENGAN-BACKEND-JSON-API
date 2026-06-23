import React from "react";

function List({ contacts }) {
  return (
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          <th>No</th>
          <th>Nama</th>
          <th>No Telepon</th>
        </tr>
      </thead>

      <tbody>
        {contacts.map((contact, index) => {
          return (
            <tr key={contact.id}>
              <td>{index + 1}</td>
              <td>{contact.name}</td>
              <td>{contact.telp}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default List;