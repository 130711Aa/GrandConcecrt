# PRODUCT REQUIREMENT DOCUMENT

## Feature: Seat Map Ticket Booking

### Objective

Create an interactive seat selection layout for event ticket booking where each seat belongs to a pricing category.

The layout must allow users to visually identify seating zones and select individual seats.

---

## Core Structure

### Stage

* Position: bottom center
* Label: "STAGE"
* Must be clearly separated from seating area

---

### Seating Levels

#### Level 1 (L1)

Located closest to stage.

Sections:

* Center seating block (large grid)
* Left angled seating block
* Right angled seating block

Seat Categories inside L1:

* Glowspire (front center premium)
* Starlume (center middle)
* Lanternwish (rear center)
* Auryn (outer edges)
* Invitation (side angled seating)

---

#### Level 2 (L2)

Located above L1.

Sections:

* Center rectangular seating block
* Smaller left & right seating clusters

Seat Categories inside L2:

* Lanternwish
* Auryn
* Invitation

---

## Seat Properties

Each seat must have:

id: unique identifier
section: L1 or L2
category: price tier
price: numeric value
status:
available
reserved
sold

Example:

seat_id: L1-A-034
level: L1
category: Glowspire
price: 500000
status: available

---

## Layout Rules

* Seats displayed as square elements
* Equal spacing between seats
* Clear visual separation between sections
* Symmetrical layout
* Seat grouping must visually reflect ticket pricing tiers
* Each seat must be individually clickable

---

## Legend

Display color legend for categories:

Glowspire
Starlume
Lanternwish
Auryn
Invitation

Legend must include:
color indicator
category name

---

## Interaction Requirements

User must be able to:

select seat
deselect seat
see price of selected seat
see seat category
see availability status

Seat states:

available → clickable
reserved → disabled
sold → disabled

---

## Responsiveness

Layout must:

scale proportionally
maintain grid alignment
preserve spacing ratios
remain readable on desktop & tablet

---

## Data Structure (JSON Example)

{
"seat_id": "L1-A-001",
"level": "L1",
"category": "Glowspire",
"price": 500000,
"status": "available"
}

---

## Future Integration

Must be compatible with:

frontend framework rendering grid layout
database seat availability sync
dynamic pricing logic
multi-event configuration

```
```
