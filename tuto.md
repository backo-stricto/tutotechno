---
# try also 'default' to start simple
theme: dracula
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.comections/94734566/slidev
# background: https://cover.sli.dev
# some information about your slides (markdown enabled)
title: Backo Tutotechno
subtitle: Backo Tutotechno
author: Bertrand Wallrich
# https://sli.dev/features/drawing
drawings:
  persist: false
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: slide-left
# enable Comark Syntax: https://comark.dev/syntax/markdown
comark: true
# duration of the presentation
duration: 35min
layout: section
---

# Tutotechno Backo

__Create your backoffice in few hours__

[https://backo-stricto.github.io/tutotechno](https://backo-stricto.github.io/tutotechno)

[https://backo.org](https://backo.org)

<footer>

<div class="grid grid-cols-2 gap-10">

<Transform :scale="0.2" origin="bottom center">

![](/images/inr_logo_rouge.png)

</Transform>

<Transform :scale="0.2" origin="bottom center">
  <div style="filter:invert(80%) saturate(1000%)">

[![https://backo.org](/images/backo.svg)](https://backo.org)

</div>
</Transform>

</div>

</footer>




---
layout: cover
---


## Plan


<Toc text-sm minDepth="0" maxDepth="1" columns="2"/>



---
layout: two-cols
---

## Disclaimers 

::left::



<Transform :scale="0.8" origin="bottom center">

![](/images/logo_bio_eurofeuille.png)

</Transform>


::right::

* __This is code__, ...some python to write
* __For developpers__, not  _idiot proof_ (A lot of callback/lambda. You can do what you want, including horrors), no __limitations__
* __Full documented__, but need to be improved (a lot of stuff linked together)
* __Choices__
  * language = python
  * reduced list of deps : flask, json, API restfull, JWT
  * __MIT Licence__



---
layout: section
---

# Installation

---
layout: two-cols-header
zoom: 0.8
---

## Installation

Install `backo`, `documento` and build your first backend.

::left::

### Install `backo`


::code-group

```bash [linux]
mkdir my_app
cd my_app
python3 -m venv .venv
source .venv/bin/activate

# With files and Sqlite3
pip install backo
```

```powershell [windows]
mkdir my_app
cd my_app
python -m venv venv_dir
venv_dir\Scripts\activate

# With files and Sqlite3
pip install backo
```

::

::right::

### Install `documento`

[documento](https://github.com/backo-stricto/documento) display an OpenAPI documentation from a backend powered by backo. It can be powered by either Swagger UI, Scalar, ReDoc or RapiDoc.

```bash
pip install documento
```

---
layout: two-cols-header
zoom: 0.8
---

## backo_init

`backo_init` build the first backoffice. It provides all python scripts. 

::left::

Run 

```bash
backo_init
```

And answers questions...

Then run 

```bash
python main.py
```
will provide a http server at `http://localhost:5000/<app_name>`

::right::

In another windows, run 

```bash
documento http://localhost:5000/<app_name>
```

documento will build another web server with the documentation for all API routes.

![](/images/documento.png)



---
zoom: 0.8
---

## CRUD in RESTful Routes 

**CRUD** is an acronym that represents the four fundamental operations used to manipulate data in an application.

| Acronym | Meaning | Description |
|---|---|---|
| C | Create | Create new data |
| R | Read | Retrieve existing data |
| U | Update | Modify existing data |
| D | Delete | Remove existing data |

In a RESTful API, these operations are generally associated with different HTTP methods.


---
zoom: 0.8
---

## Mapping CRUD to HTTP Methods

A RESTful API organizes its routes around **resources**. A resource can be a user, a product, an article, or an order.

Let's use the `users` resource as an example.

| CRUD Operation | HTTP Method | Route | Description |
|---|---|---|---|
| Create | `POST` | `/users` | Create a user |
| Read | `GET` | `/users` | Retrieve all users |
| Read | `GET` | `/users/<_id>` | Retrieve a specific user |
| Update | `PUT` | `/users/<_id>` | Replace a user |
| Update | `PATCH` | `/users/<_id>` | Partially update a user |
| Delete | `DELETE` | `/users/<_id>` | Delete a user |

The `<_id>` parameter represents the unique identifier of a resource.


---
layout: two-cols
zoom: 0.8
---

## CRUD Operations

### Create — Create a Resource

::left::

The `POST` method is used to create a new resource by sending data to the server.

**HTTP request:**

```http
POST /users
Content-Type: application/json
```

**Request body:**

```json
{
  "name": "Alice",
  "email": "alice@example.com"
}
```

::right::

**Server response — `201 Created`:**

```json
{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}
```

---
layout: two-cols
zoom: 0.8
---

### Read — Retrieve a Resource

The `GET` method is used to retrieve data without modifying it.

::left::

#### Retrieve all resources

```http
GET /users
```

**Server response — `200 OK`:**

```json
[
  {
    "id": 1,
    "name": "Alice"
  },
  {
    "id": 2,
    "name": "Bob"
  }
]
```
::right::

#### Retrieve a specific resource

```http
GET /users/1
```

**Server response — `200 OK`:**

```json
{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}
```

If the user does not exist, the server may return a `404 Not Found` status code.


---
layout: two-cols
zoom: 0.8
---

### Update — Update a Resource

::left::

Two HTTP methods can be used to update a resource: `PUT` and `PATCH`.

#### PUT — Full Replacement

The `PUT` method is used to replace the representation of a resource.

```http
PUT /users/1
Content-Type: application/json
```

```json
{
  "name": "Alice Dupont",
  "email": "alice.dupont@example.com"
}
```

::right::

#### PATCH — Partial Update

The `PATCH` method is used to modify only specific parts of a resource.

```http
PATCH /users/1
Content-Type: application/json
```

```json
{
  "name": "Alice Dupont"
}
```

In this example, only the user's name is updated.

The server may return a `200 OK` or `204 No Content` status code.



---
layout: two-cols
zoom: 0.7
---

::left::

### Delete — Delete a Resource

The `DELETE` method is used to remove a specific resource.

```http
DELETE /users/1
```

The server may return a `204 No Content` status code to indicate that the resource has been successfully deleted without returning a response body.

::right::

### HTTP Status Codes

HTTP status codes allow the server to communicate the result of a request.

| Status Code | Meaning | Usage |
|---|---|---|
| `200` | OK | Successful request |
| `201` | Created | Resource successfully created |
| `204` | No Content | Successful request without a response body |
| `400` | Bad Request | Invalid request |
| `401` | Unauthorized | Missing or invalid authentication |
| `403` | Forbidden | Access denied |
| `404` | Not Found | Resource not found |
| `409` | Conflict | Conflict with the current state of the resource |
| `422` | Unprocessable Content | Request content cannot be processed |
| `500` | Internal Server Error | Unexpected server error |


---
layout: two-cols
zoom: 0.7
---

::left::

## Use Query Parameters

Query parameters can be used to filter, sort, or paginate results.

```http
GET /users?role=admin
GET /users?sort=name
GET /users?page=2&limit=10
```

::right::

## Overview Diagram

```mermaid
flowchart TD
    A[Client] -->|HTTP Request| B[REST API]
    B --> C{CRUD Operation}
    C -->|POST| D[Create]
    C -->|GET| E[Read]
    C -->|PUT / PATCH| F[Update]
    C -->|DELETE| G[Delete]
```


---
zoom: 0.8
---

## Using `curl`

(or your browser with any json formatter extention for all **GET** routes)

 * Select in <collection_name>
 ```bash
 curl -X GET http://127.0.0.1:5000/<app_name>/<collection_name>'
```
 * Create in <collection_name>
 ```bash
 curl -H "Content-Type: application/json" -X POST http://127.0.0.1:5000/<app_name>/<collection_name> -d \' <data> \''
```
* Delete in <collection_name>
 ```bash
 curl -X DELETE http://127.0.0.1:5000/<app_name>/<collection_name>/<_id>'
```
* Update in <collection_name>
```bash
 curl -H "Content-Type: application/json" -X PUT http://127.0.0.1:5000/<app_name>/<collection_name>/<_id> -d \' <data> \''
```


---
layout: section
---

# Architecture

---
---

## Global view

<v-switch>
<template #1>

### A single application

```mermaid
---
config:
  look: handDrawn
  theme: dark
---
flowchart LR
    subgraph application
        flask@{ shape: div-rect, label: "flask" }
        subgraph backo
            backoffice@{ shape: div-rect, label: "backoffice" }
            coll1[collection 1]
            coll2[collection 2]
            coll3[collection 3]
            DBHandler1[ DBHandler ]
            DBHandler2[ DBHandler ]
            DBHandler3[ DBHandler ]
        end
        DB1[(Database)]
    end
    client1[ client ] -. GET\nPOST\nPATCH\nDELETE .-> flask
    client2[ client ] -. GET\nPOST\nPATCH\nDELETE .-> flask
    flask <==> backoffice
    backoffice <==>|"get_by_id()\ncreate()\nselect()\nupdate()"| coll1
    backoffice <==> coll2
    backoffice <==> coll3
    coll1 <==>|"get()\ncreate()\nselect()\nsave()"| DBHandler1
    DBHandler1 <-->|"SELECT * FROM WHERE"| DB1
    coll2 <==> DBHandler2
    DBHandler2 <--> DB1
    coll3 <==> DBHandler3
    DBHandler3 <--> DB1
```
</template>
<template #2>

### Integration

```mermaid
---
config:
  look: handDrawn
  theme: dark
---
flowchart LR
    subgraph application
        flask@{ shape: div-rect, label: "flask" }
        subgraph backo
            backoffice@{ shape: div-rect, label: "backoffice" }
            coll1[collection 1]
            coll2[collection 2]
            coll3[collection 3]
            DBHandler1[ DBHandler ]
            DBHandler2[ DBHandler ]
            DBHandler3( DBRestFull )
        end
        DB1[(Database 1)]
    end
    client1[ client ] -. GET\nPOST\nPATCH\nDELETE .-> flask
    client2[ client ] -. GET\nPOST\nPATCH\nDELETE .-> flask
    flask <==> backoffice
    backoffice <==>|"get_by_id()\ncreate()\nselect()\nupdate()"| coll1
    backoffice <==> coll2
    backoffice <==> coll3
    coll1 <==>|"get()\ncreate()\nselect()\nsave()"| DBHandler1
    DBHandler1 <-->|"SELECT * FROM WHERE"| DB1
    coll2 <==> DBHandler2
    DBHandler2 <-->|"coll.find().sort()"| DB2[(Database 2)]
    coll3 <==> DBHandler3
    DBHandler3 <-..->|GET\nPOST\nPATCH\nDELETE| DB3[external API]

```
</template>

</v-switch>

---
---

## Main objects


<div class="h-full flex items-center justify-center">

```mermaid {scale: 0.5}
---
config:
  look: handDrawn
  theme: dark
---
classDiagram
    direction LR
    Backoffice "0" --> "1+" Collection
    Collection "1" -- "1" Item
    Collection "1" -- "1" DBHandler
    Collection "0" --> "0+" Selection
    Collection "0" --> "0+" Action
    class DBHandler{
        get_by_id()
        select()
        save()
        create()
    }
    class Item{
        +String/Int/Dict/List...
        create()
        delete()
        load()
        save()
    }
    class Collection{
        name
        Item
        DBHandler
        register_selection()
        register_action()
        select()
        select_one()
    }
    class Action{
        name
        +String/Int/Dict/List...
        go()
    }
    class Backoffice{
        name
        register_collection()
        build_route()
    }
    class Selection{
        name
        +fields
        +filter
    }
    class current_user{
        _id
        login
        ...
        has_role()
    }
```

</div>

---
layout: section
---

# Refs and RefsList

Add `Refs` and `RefsList` to your _Item_.
---
layout: two-cols-header
zoom: 0.8
---



## References (1/3)

* link between objets (colletions)
* <span v-mark.circle.red=2>keep the database consistency</span>

<kbd>Ref</kbd> and <kbd>RefsList</kbd>

::left::

```mermaid
erDiagram
    direction LR
    classDef className fill:#f9f,stroke:#333,stroke-width:4px
    Users |o--o{ Addresses : live
    Users {
        String name
        String surname
        Bool male
    }
    Addresses {
        String name
        String address
    }
```

<div v-click>

```mermaid
erDiagram
    direction LR
    classDef className fill:#f9f,stroke:#333,stroke-width:4px
    Users |o--o{ Addresses : live
    Users {
        String name
        String surname
        Bool male
        Ref addr "link one-to-many to Addresses"
    }
    Addresses {
        String name
        String address
        Refs users "link many-to-one to Users"
    }
```

</div>

::right::


```python {hide|all|2,16|3-11,17-24|12,25|7-9,21-23|all}
my_backoffice.register_collection(
    "users",
    Item(
        {
            "name": String(),
            "surname": String(),
            "addr": Ref(
              coll="addrs", field="$.users", required=True
            ),
            "male": Bool(default=True),
        }),
    yml_users
)

my_backoffice.register_collection(
    "addrs",
    Item(
        {
            "name": String(),
            "address": String(),
            "users": RefsList(
                coll="users", field="$.addr"
            ),
        }),
    yml_addr,
    )
```



---
layout: two-cols-header
---

## References (2/3) - database consistency

::left::

<Transform :scale="0.9">

```python {2,7-9,16,20-22}
my_backoffice.register_collection(
    "users",
    Item(
        {
            "name": String(),
            "surname": String(),
            "addr": Ref(
              coll="addrs", field="$.users", required=True
            ),
            "male": Bool(default=True),
        }),
    yml_users
)
my_backoffice.register_collection(
    "addrs",
    Item(
        {
            "name": String(),
            "address": String(),
            "users": RefsList(
                coll="users", field="$.addr"
            ),
        }),
    yml_addr,
    )
```

</Transform>

::right::


<Transform :scale="0.9">

```python {hide|all}
# Create addr
moon = my_backoffice.addrs.create({"name": "moon", 
            "address": "far", "users": [] })
mars = my_backoffice.addrs.create({"name": "mars", 
            "address": "very far", "users": [] })
# Create users
neil = my_backoffice.users.create({"name": "amstrong", 
            "addr": moon._id})
matt = my_backoffice.users.create({"name": "damon", 
            "addr": mars._id})

moon.reload()
mars.reload()
len(moon.users) # -> 1
moon.delete()  # raise Error (not empty) !

# matt goes back to moon
matt.addr = moon._id
matt.save()

moon.reload()
mars.reload()

len(moon.users) # -> 2
len(mars.users) # -> 0

mars.delete()  # Ok (sorry Elon)

```

</Transform>


---
layout: two-cols-header
---

## References (3/3) - options

::left::

### Main

| Item A | Item B | description |
| -- | -- | -- |
| <kbd>Ref</kbd> | <kbd>Ref</kbd> | 0 or one to one |
| <kbd>Ref</kbd> | <kbd>RefsList</kbd> | 0 or one to many |
| <kbd>Ref(require=True)</kbd> | <kbd>RefsList</kbd> | One to many |
| <kbd>RefsList</kbd> | <kbd>RefsList</kbd> | Many to many |


::right::

<div v-click>


### RefsList

<Transform :scale="0.9">


* <kbd>ofs=</kbd> On Fill Strategy : fill the value ?
  * ```FillStrategy.FILL``` (by default) fill it
  * ```FillStrategy.NOT_FILL``` just keep ref

* <kbd>ods=</kbd> On Delete Strategy : what append when delete this item ?
  * ```DeleteStrategy.MUST_BE_EMPTY``` (by default) drop only if empty
  * ```DeleteStrategy.DELETE_REFERENCED_ITEMS``` drop all 
  * ```DeleteStrategy.UNLINK_REFERENCED_ITEMS``` references are lost


</Transform>

</div>

---
layout: section
---

# Add Constraints and exists

Add `constraints`, `required` and `exists` to yours _Items_.


---
zoom: 0.8
---

## Constraint 


```python
# example
from backo import Item, Int


def check_pair(_o, value, _old_value): 
    """
    return true if pair

    o: the root object
    value: the value of this object
    _old_value : the previous value
    """
    return not value % 2

a=Item({
    "b" : Int( default = 0, constraint=check_pair ),        # check before setting
    "d" : Int( constraint=lambda value, o : not value % 2 ), # same as above, with a lambda
    "c" : Int( constraints=[ check_pair ] ),                # A list of constraints
})

a.b = 2 # OK
a.c = 3 # -> raise an error
```



---
zoom: 0.7
---

## Exists 

This is a kind of _conditional field_, depending on the value of another field.

example :

```python
# example
from backo import Dict, Int, String

def check_if_female(value, o):
    """
    return true if Female
    """
    if o.gender == "Male":
        return False
    return True

cat=Dict({
    "name" : String(),
    "gender" : String( default = 'Male', in=[ 'Male', 'Female' ]),
    "female_infos" : Dict(
        {
        "number_of_litter" : Int(default=0, required=True)
        # ... some other attributes

    }, exists=check_if_female )
})

cat.set({ "name" : "Felix", "gender" : "Male" }
cat.female_infos   # -> None
cat.female_infos.number_of_litter = 2 # -> Raise an Error, This field doesnt exists

cat.gender = "Female"
cat.female_infos.number_of_litter = 2 # -> Ok
cat.female_infos # -> { "number_of_litter" : 2 }
```

---
layout: section
---

# Set and events

Add `set` and `on` to yours _Items_.

---
---

## Set (aka `computed fields`)


```python
from backo import Item, String, Float, Int

product = Item({
    "name": String(),
    "price": Float(default=0.0),
    "quantity": Int(default=0),
    "total": Float(
        default=0.0,
        set=lambda o: o.price * o.quantity
    )
})

product.price = 25.0
product.quantity = 4

print(product.total)  # 100.0

product.quantity = 8

print(product.total)  # 200.0
```


---
---


## Lifecycle Events

Backo automatically triggers events during the lifecycle of an `Item`.

| Event | Trigger |
|---|---|
| `created` | After object creation |
| `loaded` | After loading an object |
| `before_save` | Before saving an object |
| `saved` | After saving an object |
| `before_delete` | Before deleting an object |
| `change` | When an object's value changes (inherited from Stricto) |


---
---
## Example: Order Lifecycle

```python
from backo import Item, String, Float

def log_event(event_name, root, me, **kwargs):
    print(f"Order {root.reference}: {event_name}")

order = Item({
    "reference": String(required=True),
    "amount": Float(min=0),
    "status": String(default="pending")
}, on=[
    ("created", log_event),
    ("saved", log_event),
    ("before_delete", log_event)
])
```

---
layout: section
---

# Authentication and rights

Add a fake _authentication_ and set `rights`.

---
layout: two-cols-header
---

## How authentication work ?

::left::

1. Authentication (login/password or whatever) must be coded.
1. If auth is OK, a [JSON Web Token](https://en.wikipedia.org/wiki/JSON_Web_Token) must be set.
1. _On each route_, the token must be verified, and `current_user` must be set.


```mermaid
flowchart LR
    login[ /login ]
    route[At each route]
    setjwt[ set jwt ]
    decjwt[ decode jwt ]
    set[ current_user.set ]
    logout[ /logout ]
    dropjwt[drop jwt]

    login --> setjwt
    route --> decjwt
    decjwt --> set
    logout --> dropjwt

```
::right::

::code-group

```python [main]
@flask.route("/login", methods=["POST"])
def log_in():
    """check the login"""
    # Do the login or drop if wrong /login/password 
    login = request.json["login"]
    password = request.json["password"]

    # Set the token
    token = jwt.encode(
        {
            "exp": datetime.now(timezone.utc) 
                    + timedelta(hours=1),
            "user": {
                "_id": user._id.get_value(),
                "login": user.login.get_value(),
                "roles": user.roles.get_value(),
            },
        },
        "myappsecretkey", algorithm="HS256",
    )
    response = make_response(json.dumps({"login": "ok"}))
    response.set_cookie("jwt_token", token)
    return response

```

```python [check]
def check_user_token() -> None | Response:
    """
    Decode the jwt token and set current_user.
    """
    token = request.cookies.get("jwt_token")
    if not token:
        return jsonify({"message": "Token missing!"}), 401
    try:
        data = jwt.decode(
                 token, "myappsecretkey", 
                 algorithms=["HS256"]
               )
    except:  # pylint: disable=bare-except
        return jsonify({"message": "Token invalid!"}), 401
    
    # Set current_user with { "_id" : ... , "roles" : [] }
    current_user.set(data["user"])
    return None

# Adding routes with authentication
my_backoffice.build_routes(flask, "", check_user_token)

```

```python [use]
from backo import Item, String, Float, current_user

def is_owner_or_hr(right_name, o):
    return (
        current_user._id == o.user_id
        or current_user.has_role("HR")
    )

def can_modify_salary(right_name, o):
    return (
        current_user.has_role("HR")
    )

employee = Item({
    "email": String(
        can_read=is_owner_or_hr,
        can_modify=is_owner_or_hr
    ),
    "salary": Float(
        min=0,
        can_read=is_owner_or_hr,
        can_modify=can_modify_salary
    ),
})
```

```python [logout]
@flask.route("/logout")
def logout():
    """The logout
    clear the jwt in cookie
    """
    current_user.logout()
    response = make_response(json.dumps({"logout": True}))
    response.delete_cookie("jwt_token")
    return response

```
::



---
layout: section
---

# Files

__Handling files__


---
zoom: 0.7
---
## Files objects (1/2)

Like other [stricto types](https://github.com/backo-stricto/stricto?tab=readme-ov-file#basic-types).


| object | Description |
| -- | -- |
| <kbd>File()</kbd> | Generic object to manage a file. You need to define a FileConnector to indicate the object File where to store the file |
| <kbd>BlobFile()</kbd> | File data is integrated literally into the datastructure, so there is no need for a FileConnector. Reserved for small files. |


::code-group

```python [BlobFile] {all|4}
an_author = Item({
    'name' : String( require=True ),
    'surname' : String(),
    'pict' : BlobFile( require=True , mime_types=[ 'image/jpeg', 'image/png' ])
    'books' : RefsList( coll='books', field="$.author" )
})
```

```python [File] {all|4,5|3}
a_book = Item({
    'title' : String( require=True ),
    'thumbnail' : BlobFile( require=True , set=lambda o: o.cover.content.resize((300,300),Image.ANTIALIAS ),
    'cover' : File( require=True , mime_types=[ 'image/jpeg', 'image/png' ], 
                work=FileSystemConnector( path="/path/to/store/the/file" ) )
    'author' : RefsList( coll='authors', field="$.books" )
})
```
::

Extra specific parameters :

<Transform :scale="0.9">


| Option | Default | Description |
| - | - | - |
| ```mime_types=[ str ]``` | None | The list of allowed content types |
| ```max_size=8192``` | None | The maximum size of the file |
| ```work_connector=FileConnector``` | None | File working copy connector (main file location) |
| ```storage_connector=FileConnector``` | None | Second fileConnector used to store the file permanently after processing. If unset, file unique location is *work_connector* |

</Transform>

---
zoom: 0.7
---
## Files objects (2/2)

routes are both _embedded_ and _multipart_.

1. With files embedded in JSON in string format (for text files) or with base64 encoded (for other).
    
    ```bash
        # creating an author with a pict
        curl -X POST 'http://localhost/myApp/authors/' -d '{"surname":"John","name":"Rambo", "pict" : "base64:Sm9obiBwaWN0"}'
    ```
   
2. With a multipart route
    
    Each file is a part of the HTML multipart message. The JSON structure must be encoded in a ```_json``` multipart part.
   
    ```bash
        # creating an author with a pict
        curl -X POST -F _json='{"surname":"John","name":"Rambo"}' -F pict=@rambo.png http://localhost/myApp/authors/

        # Modifying the author picture
        curl -X PUT -F pict=@rambo1.png http://localhost/myApp/authors/id_of_rambo

        # Modifying the author picture and name
        curl -X PUT  -F _json='{ "name":"Rimbaud" }' -F pict=@rimbaud.png http://localhost/myApp/authors/id_of_rambo

    ```


* link to the file are GET \<my-app-name\>/\<collection name\>/\<_id\>/\<path\>

    ```bash
        # Link to the file
        curl -X GET http://localhost/myApp/authors/id_of_rambo/pict
    ```


---
layout: section
---

# Selection

__Similar to vues__

Define a `Selection` and use it.


---
zoom: 0.8
layout: two-cols-header
---

## SFilter

::left::

### Usage with selectors

* `$` = root
* `@` = current element inside a nested filter
* `$.address.city` = nested field
* `$.tags[0]` = index
* `$.tags[0:2]` = slice

Backo exposes `select()` and `multi_select()` on structured objects. 

### Examples

```python
from stricto import SFilter, Operator

f = SFilter('$.price', Operator.LTE, 50)
f.check(item)
books.select(f)
books.select_one(f)
```

Or more complex

```python
available = SFilter(None, Operator.AND, [
    SFilter('$.stock', Operator.GT, 0),
    SFilter('$.authors', Operator.CONTAINS,
            SFilter('@.country', Operator.EQ, 'FR')),
])
```



::right::

| Operator | Example arguments to `SFilter` |
|---|---|
| `EQ` | `'$.status', Operator.EQ, 'active'` |
| `NE` | `'$.status', Operator.NE, 'closed'` |
| `LT` | `'$.price', Operator.LT, 50` |
| `LTE` | `'$.price', Operator.LTE, 50` |
| `GT` | `'$.price', Operator.GT, 10` |
| `GTE` | `'$.price', Operator.GTE, 10` |
| `REG` | `'$.name', Operator.REG, r'^A'` |
| `AND` | `None, Operator.AND, [f1, f2]` |
| `OR` | `None, Operator.OR, [f1, f2]` |
| `NOT` | `None, Operator.NOT, f1` |
| `CONTAINS` | `'$.tags', Operator.CONTAINS, SFilter('@', Operator.EQ, 'new')` |

---
zoom: 0.8
---

## Selections 1/2

Do some _filtered tables_. <kbd>selection</kbd> = `array of path` + `a filter` + `a sort`

* <kbd>can_read</kbd> who can execute the selection ?

```python
# list of borrowed books
borrowed_book_select = Selection( [ "$.title", "$.borrow.user.login" ], 
    filter=SFilter( '$.borrowed', Operator.EQ, True ), # or filter=function()
    sort=[ "-$.borrow.date", "$.title" ],
    # can_read=function()
    )
books.register_selection("borrowed_books", borrowed_book_select)
```

| Method | Route | Description |
| -- | -- | -- |
| <kbd>GET</kbd> | \<my-app-name\>/\<collection name\>/_selections/\<selection_name\> | do the selection  |
| <kbd>GET</kbd> | \<my-app-name\>/\<collection name\>/_selections/\<selection_name\>_total | get the total  |
| <kbd>POST</kbd> | \<my-app-name\>/\<collection name\>/_selections/\<selection_name\> | do the selection with complex filter  |
| <kbd>POST</kbd> | \<my-app-name\>/\<collection name\>/_selections/\<selection_name\>_total | get the total for selection with complex filter  |



---
zoom: 0.9
---

## Selections 2/2


* the related *api route*


```bash
curl -X GET 'http://localhost/media_library/books/_selections/borrowed_books?_skip=10&_page=10' 
  '{"result": [
     ["666", "Parler couramment lorem ipsum", "Wallrich"], 
     ["1213", "Martine chez Epstein", "L..g"]
    ],
    "_skip": 10, "_page": 10}'
# Total
curl -X GET 'http://localhost/media_library/books/_selections/borrowed_books?_total=1'
'{ "total" : 12 }'
curl -X GET 'http://localhost/media_library/books/_selections/borrowed_books_total'
'{ "total" : 12 }'
```

with filter on the Selection

```bash
# All borrowed books with title containing "lorem"
curl -X GET 'http://localhost/media_library/books/_selections/borrowed_books?title.$reg=lorem'
  '{"result": [
     ["666", "Parler couramment lorem ipsum", "Wallrich"], 
    ],
    "_skip": 0, "_page": 0}'
# Total
curl -X GET 'http://localhost/media_library/books/_selections/borrowed_books?title.$reg=lorem&_total=1'
'{ "total" : 1 }'
```

---
layout: section
---

# Actions

Define an `Action` and use it.


---
---

## Actions (1/2)
More than just CRUD on an Item

<kbd>Action</kbd> = `Callable` + `parameters` + `rights` + `Item`

::code-group

```python [main] {all|10-16,18|11|13-14|12,1-6}
def borrow(action: Action, book: Item) -> None:
    """borrow the book"""
    book.borrow.user = action.user_id
    book.borrow.date = datetime.now().replace(microsecond=0)
    book.borrow.return_date = action.return_date
    book.save()

#
# Definition of the action
borrow_action = Action(
    {"user_id": String(require=True), "return_date": Datetime(require=True)},
    borrow,
    can_execute=can_borrow,
    exists=borrow_able,
)

# Add the action to the book collection
books.register_action("borrow", borrow_action)
```

```python [rights]
def can_borrow(right_name: str, book: Item) -> bool:
    if current_user.has_role("EMPLOYEE"):
        return True
    return False


def borrow_able(right_name: str, book: Item) -> bool:
    return not book.borrowed
```


---
---

## Actions (2/2)

### Rights
  * <kbd>exists</kbd> This actions means something ?
  * <kbd>can_execute</kbd> Does ```current_user``` can execute it ?



### Call

```bash
curl -X POST 'http://localhost/media_library/books/_actions/borrow/666'  -d \
  '{ "user_id" : "1234" "return_date" : "2026-03-17T17:17:33.671533" }'
```

| Method | Route | Description |
| -- | -- | -- |
| <kbd>POST</kbd> | \<my-app-name\>/\<collection name\>/_actions/\<action_name\>/\<_id\> | call action  |



---
layout: section
---

# DBHandlers

How backo store datas. A way to integrate other databases.


---
layout: two-cols-header
---

## DBHandlers (1/3)

::left::

### Related to a collection, *CRUD* Items

```python
from backo import DBMongoConnector, DBYmlConnector

# yaml collection
users_connector = DBYmlConnector(path="/tmp")
users_connector.yml_users.generate_id = \
      lambda o: f"User_{o.name}_{o.surname}"

# mongo collection
books_connector = DBMongoConnector(
    connection_string= \
      "mongodb://localhost:27017/media_library", 
    collection="Books"
)

```

* rights
  * read-only
  * read-write
* **Ref and RefsList over collections**

::right::

### Connecting rest of the world
<v-switch>
<template #1>

* Available connectors
    <Transform :scale="0.7">

    | DBHandler | description |
    | :-- | -- |
    | DBMongoConnector | Connect to a Mongo |
    | DBYmlConnector | Connect to a Yml file |
    | DBSqlite3Connector | Connect to a Sqlite2 DB |
    | DBPostgresConnector | Connect to a Posrgres DB |
    | DBYmlDirConnector | Connect to a list of Yml file |
    | DBRestFullConnector | Connect to another Restfull API |
    </Transform>



* <span v-mark.red=2>The way to manage integration</span>
* You can write your own
</template>

<template #2>

A <kbd>DBHandler</kbd> must implement thoses methods :

<Transform :scale="0.7">

| Method | description |
| -- | -- |
| <kbd>create()</kbd> | Create an object and get back its ```_id```  |
| <kbd>drop()</kbd> | drop the entire collection |
| <kbd>get_by_id()</kbd> | read by ```_id``` |
| <kbd>delete_by_id()</kbd> | delete by ```_id```  |
| <kbd>save()</kbd> | save an existing object |
| <kbd>select()</kbd> | select objects |
| <kbd>generate_id()</kbd> | compute an uniq ```_id```  |
| <kbd>check_structure()</kbd> | check or modify the structure according to the model  |

</Transform>

</template>
</v-switch>



---
layout: two-cols-header
zoom: 0.7
---

## DBHandler (2/3)

### select and filtering

::left::

```mermaid
sequenceDiagram
    Flask->>Backo: select -> query(...)
    Backo->>DBHandler: query -> SFilter(...)
    DBHandler-->>DBHandler: Transform SFilter -> DBFilter
    DBHandler->>DB: DBfilter
    DB->>DBHandler: [ dict ]
    DBHandler-->>Backo: SResponse( [ dict ] ... )
    Backo->>Backo: post Filtering
    Backo->>Flask: [ Item ] ...
```

::right::

* Transform SFilter into DBFilter
* Apply <kbd>Transformer(s)</kbd>
* Return a `SResponse` :
  * `sorted` is the sort done by the DB ?
    * _outside_ the scope of the DB (following a `Ref`)
  * `more_than_filter` is the filter totaly apply ?
    * Filter not understandable by the DBHandler (Yml file, ...)
    * Some filter operators not implemented in the DBHandler (list operators like `CONTAINS`, `SIZE` ... )
    * _outside_ the scope of the DB (following a `Ref`)
  
```python
# $.borrow.user is a Ref to the collection users
mySQLHandler.select(SFilter( None, Operator.AND, 
[ SFilter( "$.borrow.user.surname", Operator.EQ, "Bertrand", 
  SFilter( "$.title", Operator.REG, r"Martine.*" ) 
]))

```
Will return a `more_than_filter = True` and only an extraction from the DB with selection on `$.title`. backo will do the post filtering for the `$.borrow.user.surname`



---
layout: two-cols-header
zoom: 0.7
---

## DBHandler (3/3)

### pragma, structure and Transformers

::left::

#### DB structure alteration

<div v-click>

in some DB (relational), The DB structure must match the _backo model_.

```python
from backo.db import DBSqlite3Connector

mySQLHandler = DBSqlite3Connector( 'my_db_file.db', "books" )
# The backo model is given to the DBHandler when you define
# The DB connector in the collection
# Check the structure
is_ok, table_alteration_message = mySQLHandler.check_structure()
if is_ok is False:
    print('Hey, you must alter table(s) by doing something like :'
    print(table_alteration_message)

# Or apply automatically alterations (dangerous)
mySQLHandler.check_structure(True)

```
</div>

::right::

#### Transformers

<div v-click>

Transformers a used to :
* adapt an existing `DBHandler` to an existind DB.
  * Remove / rename fields
* transform *types* depending on the DB (ex : the storage of datetime differs)

```python
from backo.db import RenameTransformer, IgnoreTransformer
from backo.db import DBSqlite3Connector

mySQLHandler = DBSqlite3Connector( 'my_db_file.db', "books" )
# Store backo $.extend.summary into the DB "resume" field.
mySQLHandler.register_transformer(RenameTransformer(["extend", "summary"], ["resume"]))
# ignore simply "isbn_13" from the DB 
mySQLHandler.register_transformer(IgnoreTransformer(["isbn_13"]))

```

and all select and sort will be transformed :

```python
mySQLHandler.select(SFilter( "$.extend.summary", Operator.REG, r"Martine.*" ))

```
will be transformed in something like 

`SELECT * FROM books WHERE resume GLOB Martine.*`

</div>



---
layout: section
---

# Migration

A tool for _migrating datas_.

Uses the script `migrate.py`

---
zoom: 0.9
---

### Check the validity

Check the validity of one or more reccorded Item.

```bash
> python migrate.py
usage: migrate.py [-h] [--id [_IDS ...]] [--mode {dry_run,execute,force}] -coll COLLECTION
migrate.py: error: the following arguments are required: -coll/--collection
```

### Apply some modifications

Edit the `migration.py` file, modify the `migrate` function. then call it.


```python
# ------------------------------------------------------
# Change Here the migration function
# ------------------------------------------------------
def migrate(o: dict) -> dict:
    """fake migration"""
    return o

# To do a migration (the migration function must be filled)
report = my_backoffice.migrate( args.collection, migrate, _ids=_ids, strategy=s)
log.info(f'Migration report : \r\n{report}')

```
Then re-run ('dry-run' is the default mode).













---
layout: section
---

# Learn More


| | |
| -- | -- |
| source | [https://github.com/backo-stricto/backo](https://github.com/backo-stricto/backo) |
| documentation | [https://backo.readthedocs.io/](https://backo.readthedocs.io/) |
| examples | [https://github.com/backo-stricto/backo/tree/main/examples](https://github.com/backo-stricto/backo/tree/main/examples) |


```bash
pip install backo
```

<div class="grid grid-cols-2 gap-1">

<Transform :scale="0.2" origin="bottom center">

![](/images/inr_logo_rouge.png)

</Transform>

<Transform :scale="0.2" origin="bottom center">
  <div style="filter:invert(80%) saturate(1000%)">

![](/images/backo.svg)

</div>
</Transform>

</div>

