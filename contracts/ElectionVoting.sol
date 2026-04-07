// SPDX-License-Identifier: MIT

pragma solidity ^0.8.28;

contract ElectionVoting {

    address public owner;

    constructor(){
        owner = msg.sender;
    }

    struct Election{
        uint id;
        string name;
        bool isActive;
    }

    mapping(address => Election) public elections;
    event CreateElection(uint id, string name, bool isActive);

    function createElection(address _candidateAdd, uint _id, string memory _name, bool _isActive) public {
        elections[_candidateAdd] = Election(_id, _name, _isActive);
        emit CreateElection(_id, _name, _isActive);
    }


}