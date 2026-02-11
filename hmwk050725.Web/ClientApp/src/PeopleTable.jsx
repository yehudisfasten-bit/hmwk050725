import React from 'react';
import PersonRow from "./PersonRow";
import PersonForm from "./PersonForm";
class PeopleTable extends React.Component {
    state = {
        people: [],
        currentFirstName: '',
        currentLastName: '',
        currentAge: ''
    }
    onFNChange = (e) => {
        this.setState({ currentFirstName: e.target.value })
    }
    onLNChange = (e) => {
        this.setState({ currentLastName: e.target.value })
    }
    onAChange = (e) => {
        this.setState({ currentAge: e.target.value })
    }
    onClearClick = () => {
        this.setState({ people: [] });
    }

    onAddClick = () => {
        const newPerson = {
            firstName: this.state.currentFirstName,
            lastName: this.state.currentLastName,
            age: this.state.currentAge
        };
        this.setState({
            people: [...this.state.people, newPerson],
            currentFirstName: '',
            currentLastName: '',
            currentAge: ''
        });
    }

    render() {
        return(
            <div>
                <PersonForm currentFirstName={this.state.currentFirstName}
                    currentLastName={this.state.currentLastName}
                    currentAge={this.state.currentAge}
                    onAddClick={this.onAddClick}
                    onClearClick={this.onClearClick}
                    onFNChange={this.onFNChange}
                    onLNChange={this.onLNChange}
                    onAChange={this.onAChange}/>
            <div>
            <table className="table table-hover table-striped table-bordered">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                    <tbody>
                            {this.state.people.map((p, index) =>
                                <PersonRow key={index} person={p} />
                            )}
                </tbody>
            </table>
                </div>
            </div>
        )
    }
}

export default PeopleTable;

