// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DigiMandi {
  // Add to event definitions
event ContractDeployed(address indexed deployer, uint256 timestamp);
event MSPUpdated(string indexed cropType, uint256 newPrice);

// Add to constructor
constructor() {
    owner = msg.sender;
    listingCounter = 0;
    shareCounter = 0;
    
    // Initialize MSP prices
    mspPrices["Rice"] = 0.00002 ether;
    mspPrices["Wheat"] = 0.000018 ether;
    mspPrices["Cotton"] = 0.00006 ether;
    
    emit ContractDeployed(msg.sender, block.timestamp);
}

// Update setMSP function
function setMSP(string memory _cropType, uint256 _price) external onlyOwner {
    mspPrices[_cropType] = _price;
    emit MSPUpdated(_cropType, _price);
}
    address public owner;
    uint256 public listingCounter;
    uint256 public shareCounter;
    
    enum ListingStatus { Active, Sold, Cancelled }
    enum ListingType { Bidding, Contract, CropShare }
    
    struct ProduceListing {
        uint256 id;
        address farmer;
        string cropType;
        uint256 quantity;
        uint256 qualityScore;
        uint256 basePrice;
        uint256 minBid;
        uint256 deadline;
        ListingStatus status;
        ListingType listingType;
        address highestBidder;
        uint256 highestBid;
        bool mspFallback;
        string ipfsHash; // For quality certificates
    }
    
    struct CropShare {
        uint256 shareId;
        address farmer;
        string cropType;
        uint256 totalShares;
        uint256 sharesSold;
        uint256 pricePerShare;
        uint256 harvestDate;
        bool isActive;
    }
    
    struct ShareOwnership {
        address shareholder;
        uint256 shares;
    }
    
    mapping(uint256 => ProduceListing) public listings;
    mapping(uint256 => CropShare) public cropShares;
    mapping(uint256 => mapping(address => uint256)) public shareBalances;
    mapping(string => uint256) public mspPrices;
    mapping(uint256 => ShareOwnership[]) public shareOwners;
    
    event ProduceListed(uint256 indexed id, address indexed farmer, string cropType, uint256 quantity);
    event BidPlaced(uint256 indexed id, address indexed bidder, uint256 amount);
    event ListingSold(uint256 indexed id, address indexed buyer, uint256 price);
    event MSPActivated(uint256 indexed id, uint256 mspPrice);
    event CropShareCreated(uint256 indexed shareId, address indexed farmer, string cropType);
    event SharePurchased(uint256 indexed shareId, address indexed buyer, uint256 shares);
    event QualityVerified(uint256 indexed listingId, string ipfsHash);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }
    
    modifier onlyFarmer(uint256 listingId) {
        require(listings[listingId].farmer == msg.sender, "Only listing farmer can call this");
        _;
    }
    
    modifier activeListing(uint256 listingId) {
        require(listings[listingId].status == ListingStatus.Active, "Listing not active");
        _;
    }
    
    
    function listProduce(
        string memory _cropType,
        uint256 _quantity,
        uint256 _qualityScore,
        uint256 _minBid,
        uint256 _duration,
        ListingType _listingType,
        bool _mspFallback,
        string memory _ipfsHash
    ) external returns (uint256) {
        require(_quantity > 0, "Quantity must be positive");
        require(_qualityScore >= 1 && _qualityScore <= 10, "Quality score must be 1-10");
        require(_duration > 0, "Duration must be positive");
        
        listingCounter++;
        uint256 deadline = block.timestamp + _duration;
        
        listings[listingCounter] = ProduceListing({
            id: listingCounter,
            farmer: msg.sender,
            cropType: _cropType,
            quantity: _quantity,
            qualityScore: _qualityScore,
            basePrice: _minBid,
            minBid: _minBid,
            deadline: deadline,
            status: ListingStatus.Active,
            listingType: _listingType,
            highestBidder: address(0),
            highestBid: 0,
            mspFallback: _mspFallback,
            ipfsHash: _ipfsHash
        });
        
        emit ProduceListed(listingCounter, msg.sender, _cropType, _quantity);
        return listingCounter;
    }
    
    function placeBid(uint256 listingId) external payable activeListing(listingId) {
        ProduceListing storage listing = listings[listingId];
        
        require(block.timestamp < listing.deadline, "Bidding period ended");
        require(msg.value > listing.highestBid, "Bid must be higher than current bid");
        require(msg.value >= listing.minBid, "Bid must meet minimum requirement");
        require(listing.listingType == ListingType.Bidding, "Not a bidding listing");
        
        // Refund previous highest bidder
        if (listing.highestBidder != address(0)) {
            payable(listing.highestBidder).transfer(listing.highestBid);
        }
        
        listing.highestBid = msg.value;
        listing.highestBidder = msg.sender;
        
        emit BidPlaced(listingId, msg.sender, msg.value);
    }
    
    function finalizeBidding(uint256 listingId) external activeListing(listingId) onlyFarmer(listingId) {
        ProduceListing storage listing = listings[listingId];
        
        require(block.timestamp >= listing.deadline, "Bidding period not ended");
        require(listing.listingType == ListingType.Bidding, "Not a bidding listing");
        
        if (listing.highestBidder != address(0)) {
            // Successful bid
            payable(listing.farmer).transfer(listing.highestBid);
            listing.status = ListingStatus.Sold;
            emit ListingSold(listingId, listing.highestBidder, listing.highestBid);
        } else if (listing.mspFallback) {
            // MSP fallback
            uint256 mspPrice = mspPrices[listing.cropType] * listing.quantity;
            listing.status = ListingStatus.Sold;
            emit MSPActivated(listingId, mspPrice);
        } else {
            listing.status = ListingStatus.Cancelled;
        }
    }
    
    function createCropShare(
        string memory _cropType,
        uint256 _totalShares,
        uint256 _pricePerShare,
        uint256 _harvestDate
    ) external returns (uint256) {
        require(_totalShares > 0, "Must have shares");
        require(_pricePerShare > 0, "Price must be positive");
        require(_harvestDate > block.timestamp, "Harvest must be in future");
        
        shareCounter++;
        
        cropShares[shareCounter] = CropShare({
            shareId: shareCounter,
            farmer: msg.sender,
            cropType: _cropType,
            totalShares: _totalShares,
            sharesSold: 0,
            pricePerShare: _pricePerShare,
            harvestDate: _harvestDate,
            isActive: true
        });
        
        emit CropShareCreated(shareCounter, msg.sender, _cropType);
        return shareCounter;
    }
    
    function buyCropShares(uint256 shareId, uint256 shares) external payable {
        CropShare storage cropShare = cropShares[shareId];
        
        require(cropShare.isActive, "Crop share not active");
        require(shares > 0, "Must buy at least one share");
        require(cropShare.sharesSold + shares <= cropShare.totalShares, "Not enough shares available");
        require(msg.value == shares * cropShare.pricePerShare, "Incorrect payment amount");
        
        cropShare.sharesSold += shares;
        shareBalances[shareId][msg.sender] += shares;
        
        shareOwners[shareId].push(ShareOwnership({
            shareholder: msg.sender,
            shares: shares
        }));
        
        // Transfer payment to farmer
        payable(cropShare.farmer).transfer(msg.value);
        
        emit SharePurchased(shareId, msg.sender, shares);
        
        // Deactivate if all shares sold
        if (cropShare.sharesSold == cropShare.totalShares) {
            cropShare.isActive = false;
        }
    }
    
    
    function addQualityCertificate(uint256 listingId, string memory _ipfsHash) external onlyFarmer(listingId) {
        listings[listingId].ipfsHash = _ipfsHash;
        emit QualityVerified(listingId, _ipfsHash);
    }
    
    function getActiveListings() external view returns (uint256[] memory) {
        uint256 activeCount = 0;
        
        for (uint256 i = 1; i <= listingCounter; i++) {
            if (listings[i].status == ListingStatus.Active) {
                activeCount++;
            }
        }
        
        uint256[] memory activeListings = new uint256[](activeCount);
        uint256 currentIndex = 0;
        
        for (uint256 i = 1; i <= listingCounter; i++) {
            if (listings[i].status == ListingStatus.Active) {
                activeListings[currentIndex] = i;
                currentIndex++;
            }
        }
        
        return activeListings;
    }
    
    function getShareOwners(uint256 shareId) external view returns (ShareOwnership[] memory) {
        return shareOwners[shareId];
    }
    
    function getUserShares(address user) external view returns (uint256[] memory, uint256[] memory) {
        uint256 count = 0;
        
        // Count user's shares across all crop shares
        for (uint256 i = 1; i <= shareCounter; i++) {
            if (shareBalances[i][user] > 0) {
                count++;
            }
        }
        
        uint256[] memory shareIds = new uint256[](count);
        uint256[] memory amounts = new uint256[](count);
        uint256 index = 0;
        
        for (uint256 i = 1; i <= shareCounter; i++) {
            uint256 balance = shareBalances[i][user];
            if (balance > 0) {
                shareIds[index] = i;
                amounts[index] = balance;
                index++;
            }
        }
        
        return (shareIds, amounts);
    }
    /**
 * @notice Returns the IDs of all active ProduceListings created by the caller.
 * @dev Iterates through all listings and filters by status and farmer address.
 * @return activeFarmerListings Array of uint256 listing IDs.
 */
 function getActiveListingsByFarmer(
    address _farmer // ⬅️ The essential argument required for filtering
) 
    public 
    view 
    returns (uint256[] memory) 
{
    // PASS 1: Calculate the exact size needed for the result array
    uint256 activeCount = 0;
    for (uint256 id = 1; id <= listingCounter; id++) {
        // Check if the listing belongs to the farmer AND is Active (Status 0)
        if (listings[id].farmer == _farmer && listings[id].status == ListingStatus.Active) {
            activeCount++;
        }
    }

    // PASS 2: Create the array in memory and populate it
    uint256[] memory farmerListingIds = new uint256[](activeCount);
    uint256 currentIndex = 0;
    
    // We iterate again, this time filling the array
    for (uint256 id = 1; id <= listingCounter; id++) {
        if (listings[id].farmer == _farmer && listings[id].status == ListingStatus.Active) {
            // Safety break just in case, though it should equal activeCount
            if (currentIndex >= activeCount) break; 
            
            farmerListingIds[currentIndex] = id;
            currentIndex++;
        }
    }
    
    return farmerListingIds;
}

/**
 * @notice Returns the IDs of all active ProduceListings of type 'Contract' created by the caller.
 * @dev Filters by status, farmer address, and ListingType.Contract.
 * @return activeContractListings Array of uint256 listing IDs.
 */
function getActiveContractListingsByFarmer() external view returns (uint256[] memory activeContractListings) {
    uint256 count = 0;
    address caller = msg.sender;
    
    // First pass: Count how many active Contract listings belong to the caller
    for (uint256 i = 1; i <= listingCounter; i++) {
        // Check for Active status AND farmer matching the caller AND ListingType.Contract
        if (listings[i].status == ListingStatus.Active 
            && listings[i].farmer == caller 
            && listings[i].listingType == ListingType.Contract) {
            count++;
        }
    }
    
    activeContractListings = new uint256[](count);
    uint256 currentIndex = 0;
    
    // Second pass: Populate the array
    for (uint256 i = 1; i <= listingCounter; i++) {
        if (listings[i].status == ListingStatus.Active 
            && listings[i].farmer == caller 
            && listings[i].listingType == ListingType.Contract) {
            activeContractListings[currentIndex] = i;
            currentIndex++;
        }
    }
    
    return activeContractListings;
}
/**
 * @notice Returns the IDs of all active CropShare campaigns created by the caller.
 * @dev Iterates through all shares and filters by farmer address and active status.
 * @return activeFarmerShares Array of uint256 share IDs.
 */
function getActiveCropSharesByFarmer() external view returns (uint256[] memory activeFarmerShares) {
    uint256 count = 0;
    address caller = msg.sender;
    
    // First pass: Count how many active shares belong to the caller
    for (uint256 i = 1; i <= shareCounter; i++) {
        // Check if the share is Active AND the farmer matches the caller
        if (cropShares[i].isActive && cropShares[i].farmer == caller) {
            count++;
        }
    }
    
    activeFarmerShares = new uint256[](count);
    uint256 currentIndex = 0;
    
    // Second pass: Populate the array with the found share IDs
    for (uint256 i = 1; i <= shareCounter; i++) {
        if (cropShares[i].isActive && cropShares[i].farmer == caller) {
            activeFarmerShares[currentIndex] = i;
            currentIndex++;
        }
    }
    
    return activeFarmerShares;
}
}
