---
title: "What Does It Mean for a Routing System to Be \"Redundant\"? Is Redundancy Good or Bad?"
slug: "what-does-it-mean-for-a-routing-system-to-be-redundant"
subject: "computer-technology"
volume: 4200
answer: "A redundant routing system has more than one path between any two connected devices, so if a router or link fails, data is sent over a different route. That makes the network fault-tolerant, which is good. The AP Computer Science Principles framework adds the trade-off: redundancy usually needs extra resources, such as more routers, links and setup work."
updated: "2026-12-15"
metaTitle: "What Does It Mean for a Routing System to Be Redundant?"
metaDescription: "A redundant routing system has more than one path between devices, so data reroutes if a link fails. Why that is good, its cost and how failover works."
publishAt: "2026-07-21T18:00:11.674Z"
figures:
  diagram: {alt: "Diagram comparing a network with one path, where one failed router or link cuts devices off and is a single point of failure, with a redundant network of two or more paths, where data is sent via a different route and the system is fault-tolerant at the cost of extra routers, links and setup; a table shows OSPF Hello packets every 10 seconds on a LAN with a dead interval of about 4 times that, and VRRP backup router takeover in around 3 seconds", caption: "Redundancy means more than one path, so a single failure no longer cuts devices off. Sources: AP CSP Course and Exam Description (2023), CSN-1.E; IETF RFC 2328; RFC 5798.", width: 1600, height: 900}
widget:
  type: "step-flow"
  props: {"mode": "decision", "steps": [{"label": "Data flows from A to B over the best path", "detail": "The routing protocol has picked a route. In a redundant network, at least one other path between A and B also exists."}, {"label": "A router or link on that path fails", "detail": "With OSPF, neighbors stop receiving the failed router's Hello packets. After the dead interval, a multiple of the Hello interval, they declare it down."}, {"label": "Routers recompute their routes", "detail": "OSPF recalculates routes from its link-state data and finds the best path that still works."}, {"label": "Data is sent via a different route", "detail": "Later packets follow the alternate path, so the devices at each end stay connected."}], "outcome": "Because a second path existed, one failure did not cut the connection. That is fault tolerance, and it is why redundancy is considered good even though it needs extra resources."}
faq:
  - q: "What is network redundancy?"
    a: "Network redundancy is the inclusion of extra components, such as additional links and routers, that can take over if other components fail. The AP Computer Science Principles framework says one way to achieve it is to have more than one path between any two connected devices, so a single failure does not disconnect them."
  - q: "Why is redundancy good for the Internet?"
    a: "Redundancy makes the Internet fault-tolerant: if a device or connection fails, later data is sent by a different route when one exists. The AP CSP framework adds that redundant routing options increase the Internet's reliability and help it scale to more devices and more people. Users can keep working even when parts of the network fail."
  - q: "What are the downsides of network redundancy?"
    a: "Redundancy costs more. You pay for extra routers, circuits and spare capacity that may sit idle until something fails, and you have to configure and test the failover. Microsoft's reliability guidance also warns that more redundancy means more cost and can add design complexity. These are trade-offs, not reasons to avoid redundancy where uptime matters."
  - q: "What is a single point of failure?"
    a: "A single point of failure is one component whose failure stops the whole system, such as the only router or the only cable between two sites. VRRP, the Virtual Router Redundancy Protocol in RFC 5798, was designed to remove the single point of failure that a static default gateway creates on a local network."
  - q: "How long does it take a network to reroute after a failure?"
    a: "It depends on the protocol and its timers. OSPF routers send Hello packets every 10 seconds on a typical LAN in the RFC 2328 sample values, and declare a silent neighbor down after a dead interval of several Hello periods, often 4. VRRP lets a backup router take over a failed default gateway in around three seconds with default settings."
---
## What does it mean for a routing system to be redundant?

A routing system is **redundant when there is more than one path between any two connected devices**, so that if one router or link fails, data can be sent over a different route. The AP Computer Science Principles Course and Exam Description (CSN-1.E.2 and CSN-1.E.3) defines redundancy as extra components that can mitigate failure when other components fail, and gives multiple paths as the network example.

The common wrong answers misread the everyday meaning of "redundant":

- **"It repeats unnecessary data" or "it is wasteful":** in networking, redundant does not mean useless. The extra paths are there on purpose.
- **"It sends every packet twice":** redundancy is about having another route available, not duplicating each transmission.
- **"Only one path is used, so it is efficient":** a single path is the opposite of redundant. It makes that path a single point of failure.

So the answer to "is redundancy good or bad?" is **good**, with a cost attached.

## Is redundancy in a network good or bad?

It is good because it makes the system fault-tolerant, and it is costly because it needs extra resources. The AP CSP framework states both sides directly: redundancy within a system often requires additional resources, but it provides fault tolerance, and redundant routing options increase the reliability of the Internet and help it scale to more devices and people.

{{figure:diagram}}

| Point | What the source says | Source |
|---|---|---|
| Fault tolerance | A system that can support failures and still function is fault-tolerant | AP CSP CED, CSN-1.E.5 |
| Rerouting | If a device or connection fails, later data goes by a different route, if possible | AP CSP CED, CSN-1.E.4 |
| Reliability and scale | Redundant routing options raise reliability and help the Internet scale | AP CSP CED, CSN-1.E.7 |
| Cost | Redundancy often requires additional resources | AP CSP CED, CSN-1.E.6 |
| Design trade-offs | More redundancy means more cost, and flow-specific designs can add complexity | Microsoft Azure Well-Architected Framework, RE:05 |

The AP framework also explains why fault tolerance matters: parts of complex systems fail at unexpected times, often in groups, and fault tolerance lets people keep using the network. NIST's glossary, citing CNSSI 4009-2022, defines fault tolerance as the ability of a system to continue to run when one or more components fail.

## How does a network reroute traffic when a link fails?

Routers detect the failure, recompute their routes and send later data along a path that still works. Dynamic routing protocols do this automatically. RFC 2328 describes OSPF as a link-state protocol that recalculates routes quickly when the topology changes, using a minimum of routing protocol traffic.

| Mechanism | How it detects or handles failure | Values in the standard |
|---|---|---|
| OSPF Hello packets (RFC 2328, App. C.3) | Routers send Hellos on their interfaces; neighbors that stop hearing them declare the router down | Sample Hello interval 10 s on a LAN, 30 s on an X.25 network |
| OSPF RouterDeadInterval (RFC 2328, App. C.3) | Seconds of silence before neighbors declare a router down | A multiple of the Hello interval, the RFC suggests 4 |
| VRRP version 3 (RFC 5798) | A backup router takes over the virtual default gateway when the master fails | Around 3 seconds with default parameters (sec. 1.3) |

OSPF handles failures between routers. VRRP handles the router your own computer sends its traffic to. RFC 5798 says VRRP exists to remove the single point of failure that a static default route creates: several routers on the LAN back up one virtual router, and if the master becomes unavailable, the highest-priority backup takes over after a short delay.

Redundancy only pays off if those backups actually work. NIST SP 800-53 Rev. 5 defines failover as the capability to switch to a backup or standby system automatically, typically without human intervention, when the active one fails.

## How is redundancy different from fault tolerance and load balancing?

Redundancy is the extra equipment, fault tolerance is the result and load balancing is a different use of the same extra paths. Microsoft defines redundancy as multiple identical instances of a workload component. Fault tolerance is what you get when those instances keep the system running through a failure.

Load balancing spreads normal traffic across several paths for performance. RFC 2328 notes that when several equal-cost routes exist, OSPF distributes traffic equally among them. Those same paths also act as backups for each other, so one design often gives you both.

Microsoft's reliability guidance gives a useful warning. If two nodes each run at 60 percent to share the load and one fails, the survivor would need to run at 120 percent, which it cannot do. Spare capacity has to be planned, or the "backup" path becomes overloaded the moment it is needed.

Routers and the cables between them are physical equipment, so redundancy here means buying more [hardware](/study-guides/computer-technology/any-computer-parts-that-you-can-actually-touch-are-considered-to-be) and setting it up to fail over. For more networking and computer basics, see the [computer technology study guides](/study-guides/computer-technology).

## Sources

- [College Board, AP Computer Science Principles Course and Exam Description, effective fall 2023](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf), Topic 4.2 Fault Tolerance, CSN-1.E.1 to CSN-1.E.7
- [IETF RFC 2328, OSPF Version 2](https://www.rfc-editor.org/rfc/rfc2328.html), abstract, sec. 1.1 and App. C.3
- [IETF RFC 5798, Virtual Router Redundancy Protocol (VRRP) Version 3 (March 2010)](https://www.rfc-editor.org/rfc/rfc5798.html), sec. 1.2, 1.3 and 3
- [NIST CSRC Glossary: fault tolerance](https://csrc.nist.gov/glossary/term/fault_tolerance)
- [NIST CSRC Glossary: failover](https://csrc.nist.gov/glossary/term/failover) (NIST SP 800-53 Rev. 5)
- [Microsoft Learn, Azure Well-Architected Framework: Architecture strategies for designing for redundancy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy)

Last checked: December 15, 2026.
