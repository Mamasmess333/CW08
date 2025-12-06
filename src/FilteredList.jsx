import React, { Component } from 'react';
import { Dropdown } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      typeFilter: 'All'
    };
  }

  onSearch = (event) => {
    this.setState({ search: event.target.value });
  }

  onFilterChange = (filterType) => {
    this.setState({ typeFilter: filterType });
  }

  filterItem = (item) => {
    // Check if item matches search filter
    const matchesSearch = item.name.toLowerCase().includes(this.state.search.toLowerCase());
    
    // Check if item matches type filter
    const matchesType = this.state.typeFilter === 'All' || item.type === this.state.typeFilter;
    
    // Return true only if both filters match
    return matchesSearch && matchesType;
  }

  render() {
    const filteredItems = this.props.items.filter(item => this.filterItem(item));

    return (
      <div className="filtered-list">
        <div className="filters">
          <input
            type="text"
            placeholder="Search produce..."
            onChange={this.onSearch}
            value={this.state.search}
            className="search-input"
          />
          <Dropdown onSelect={this.onFilterChange}>
            <Dropdown.Toggle variant="default" id="type-filter">
              {this.state.typeFilter === 'All' ? 'Filter by Type' : this.state.typeFilter}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="All">All</Dropdown.Item>
              <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
              <Dropdown.Item eventKey="Vegetable">Vegetable</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
        <List items={filteredItems} />
      </div>
    );
  }
}

export default FilteredList;

