// SPDX-License-Identifier: MIT

pragma solidity ^0.8.28;

contract ElectionVoting {

    address public immutable owner;
    uint256 public electionCount;
    
    constructor(){
        owner = msg.sender;
    }

    struct Election{
        uint256 id;
        string name;
        bool isActive;
    }

    struct Candidate{
        uint256 id;
        string partyName;
        string name;
        uint256 votingCount;
    }

    mapping(uint256 => Election) public elections;
    event CreateElection(uint id, string name, bool isActive);

    mapping(uint256 => mapping(uint256 => Candidate)) public candidates;
    event CreateCandidate(uint elecId, uint candidId);

    mapping(uint256 => uint256) public candidateCount;
    
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    mapping(uint256 => mapping(address => bool)) public hasApplied;
    event Voted(uint256 elecId, uint candidId, address voter );

    // modifier onlyOwner() {
    //     require(msg.sender == owner, "Not owner");
    //     _;
    // }


    function createElection( 
        string calldata _name 
    ) external  {
        electionCount++;
        require(elections[electionCount].id == 0, "Election already Exist");
        elections[electionCount] = Election(electionCount, _name, false);
        emit CreateElection(electionCount, _name, false);
    }

    function startElection(uint256 _id) external  {
        require(elections[_id].id != 0, "Election does not exist");
        require(!elections[_id].isActive, "Election already started");
        elections[_id].isActive = true;
    }

    function stopElection(uint256 _id) external  {
        require(elections[_id].id != 0, "Election does not exist");
        require(elections[_id].isActive  , "Elections already completed");
        elections[_id].isActive = false; 
    }

    function applyCandidate(
        uint256 _electionId, 
        string calldata _partyName, 
        string calldata _name
    ) external {
        require(elections[_electionId].id != 0, "Election does not exist");
        require(!elections[_electionId].isActive, "Election is already started ");
        require(!hasApplied[_electionId][msg.sender], "Already applied");
        uint256 candidId = ++candidateCount[_electionId];
        candidates[_electionId][candidId] = Candidate(candidId, _partyName, _name, 0);
        emit CreateCandidate(_electionId, candidId); 
    }

    function voteCandidate(
        uint256 _electionId, 
        uint256 _candidateId
    ) external {
        require(elections[_electionId].id != 0, "Election does not exist");
        require(elections[_electionId].isActive, "Election is not active yet");
        require(!hasVoted[_electionId][msg.sender], "Vote allowed only at once");
        hasVoted[_electionId][msg.sender] = true;
        candidates[_electionId][_candidateId].votingCount++;
        emit Voted(_electionId, _candidateId, msg.sender);
    }

    function getResult(uint256 _electionId) 
        external  
        view 
        returns(uint256, string memory, string memory)
    {
        require(elections[_electionId].id != 0, "Election does not exist");
        require(!elections[_electionId].isActive, "Election is not complete yet");
        require(candidateCount[_electionId] != 0, "no candidate");
        uint256 maxVote;
        string memory winnerPartyName;
        string memory winnerName;

        for(uint256 i=1; i<= candidateCount[_electionId];){
            Candidate storage c = candidates[_electionId][i];
            if(c.votingCount > maxVote){
                maxVote = c.votingCount;
                winnerPartyName = c.partyName;
                winnerName = c.name;
            }
            unchecked { i++; }
        }
        return (maxVote, winnerPartyName, winnerName);
    }

}