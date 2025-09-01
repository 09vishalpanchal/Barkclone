--
-- PostgreSQL database dump
--

-- Dumped from database version 16.9 (84ade85)
-- Dumped by pg_dump version 16.9

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: business_categories; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.business_categories (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    business_id character varying NOT NULL,
    category_id character varying NOT NULL,
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.business_categories OWNER TO neondb_owner;

--
-- Name: business_contacts; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.business_contacts (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    business_id character varying NOT NULL,
    email character varying,
    contact_number character varying,
    whatsapp_number character varying,
    address text,
    postcode character varying,
    city_id character varying,
    locality_id character varying,
    is_primary boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.business_contacts OWNER TO neondb_owner;

--
-- Name: businesses; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.businesses (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name character varying NOT NULL,
    profile_pic_url character varying,
    business_summary text,
    year_of_establishment integer,
    number_of_employees integer,
    gstin character varying,
    mode_of_payment text[] DEFAULT '{}'::text[],
    is_claimed boolean DEFAULT false,
    is_approved_by_admin boolean DEFAULT false,
    is_featured_business boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.businesses OWNER TO neondb_owner;

--
-- Name: cities; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.cities (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    country_id character varying NOT NULL,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    slug text NOT NULL,
    is_popular boolean DEFAULT false,
    feature_image_url text
);


ALTER TABLE public.cities OWNER TO neondb_owner;

--
-- Name: countries; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.countries (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    code text NOT NULL,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    feature_image_url text
);


ALTER TABLE public.countries OWNER TO neondb_owner;

--
-- Name: leads; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.leads (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    category_id character varying NOT NULL,
    form_data jsonb NOT NULL,
    contact_info jsonb NOT NULL,
    status character varying DEFAULT 'new'::character varying,
    priority character varying DEFAULT 'medium'::character varying,
    notes text,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now(),
    customer_name character varying,
    customer_email text,
    customer_phone text,
    location text,
    postcode text
);


ALTER TABLE public.leads OWNER TO neondb_owner;

--
-- Name: localities; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.localities (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    city_id character varying NOT NULL,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    slug text NOT NULL,
    feature_image_url text
);


ALTER TABLE public.localities OWNER TO neondb_owner;

--
-- Name: professionals; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.professionals (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    company_name text,
    email text NOT NULL,
    phone_number text,
    has_website boolean DEFAULT false,
    company_size character varying,
    service_area character varying,
    postcode text,
    service_radius integer,
    status character varying DEFAULT 'pending'::character varying,
    notes text,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.professionals OWNER TO neondb_owner;

--
-- Name: reviews; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.reviews (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    customer_name character varying NOT NULL,
    rating integer NOT NULL,
    review_text text NOT NULL,
    country_id character varying,
    "position" character varying DEFAULT 'home'::character varying NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    category_ids character varying[],
    CONSTRAINT reviews_position_check CHECK ((("position")::text = ANY ((ARRAY['home'::character varying, 'category'::character varying])::text[]))),
    CONSTRAINT reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5)))
);


ALTER TABLE public.reviews OWNER TO neondb_owner;

--
-- Name: service_categories; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.service_categories (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    description text,
    icon text,
    slug text NOT NULL,
    parent_id character varying,
    level integer DEFAULT 1 NOT NULL,
    sort_order integer DEFAULT 0,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    is_popular boolean DEFAULT false,
    feature_image_url text,
    svg_icon text
);


ALTER TABLE public.service_categories OWNER TO neondb_owner;

--
-- Name: users; Type: TABLE; Schema: public; Owner: neondb_owner
--

CREATE TABLE public.users (
    id character varying DEFAULT gen_random_uuid() NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    first_name text NOT NULL,
    last_name text NOT NULL,
    user_type text NOT NULL,
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.users OWNER TO neondb_owner;

--
-- Data for Name: business_categories; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.business_categories (id, business_id, category_id, created_at) FROM stdin;
af50a663-8937-4c5a-9627-33b25cd12f42		da10152b-fe62-4cc6-afd4-95af7607809f	2025-08-30 11:13:23.404985
65b7bb39-55c1-416f-855f-1973fb790936		ece24b87-52a8-4461-81a4-6d21d70b3386	2025-08-30 11:13:23.404985
7f022e5e-39d5-45e8-a149-491ac09c09ec		cc671cda-ed2f-4a70-9536-50654a82a908	2025-08-30 11:13:23.404985
8f4b8ec1-e7e3-43bc-826c-048da70e32e4	844d2aa2-ca78-486e-a1ad-8bde80e85b00	da10152b-fe62-4cc6-afd4-95af7607809f	2025-08-30 11:24:01.849655
e68c37ac-9d29-4fd1-8ef2-51358a91d8a9	01b289b3-4049-467b-b51a-06ad097fb0b0	da10152b-fe62-4cc6-afd4-95af7607809f	2025-08-30 11:45:49.808103
296660da-16b7-4f22-bf19-c6cf679c1d64	96a4b2ee-6186-45b8-95bf-f035d1303e7e	7c3c2b3f-0871-4b7d-b29a-65c7549fc39d	2025-08-30 11:53:53.253908
27bace22-6fd3-42c0-9a92-16b6658a4586	96a4b2ee-6186-45b8-95bf-f035d1303e7e	355e8ecf-69a0-4217-a8f1-ae0998109822	2025-08-30 11:53:53.253908
051d75ad-1a74-4b05-be69-a540eeab3136	96a4b2ee-6186-45b8-95bf-f035d1303e7e	85aa0283-0ebb-4106-9c99-d92ffcd45540	2025-08-30 11:53:53.253908
d891caf1-b505-49d6-a486-46816cb8ceec	96a4b2ee-6186-45b8-95bf-f035d1303e7e	18001575-1d74-40e7-8e06-136e19bbbc41	2025-08-30 11:53:53.253908
4a494996-8713-4461-91d7-d2f714d0d00a	96a4b2ee-6186-45b8-95bf-f035d1303e7e	66d3a543-828a-4533-9c79-d7116811ba74	2025-08-30 11:53:53.253908
01ad2d77-82db-4584-b48d-f6f3641a7b39	96a4b2ee-6186-45b8-95bf-f035d1303e7e	e6075ab3-4560-4907-9fd5-4cfaba68acc3	2025-08-30 11:53:53.253908
d4f5f2f4-8d76-4fd5-a9ec-7a265b3104f8	f24cc694-0904-4368-b6a5-d2ca6d5d777e	66d3a543-828a-4533-9c79-d7116811ba74	2025-08-30 12:44:25.479186
301830e7-74a5-4f1a-8e2f-cded7302a1b5	f24cc694-0904-4368-b6a5-d2ca6d5d777e	559937a0-4297-4cfa-acae-62f267f3e24d	2025-08-30 12:44:25.479186
d15dc213-a66b-468b-86e6-2408177a74f2	f24cc694-0904-4368-b6a5-d2ca6d5d777e	da10152b-fe62-4cc6-afd4-95af7607809f	2025-08-30 12:44:25.479186
\.


--
-- Data for Name: business_contacts; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.business_contacts (id, business_id, email, contact_number, whatsapp_number, address, postcode, city_id, locality_id, is_primary, created_at, updated_at) FROM stdin;
d18b1492-9d51-4440-b73c-2eb61cbac763		fgdfgdfgdf@ffdsf.com	65765765756	67657567	ghjghj ghj ghjghj	7567567	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	700392a1-8ff5-4a62-b856-2d4cc85e9a38	t	2025-08-30 11:13:23.462336	2025-08-30 11:13:23.462336
247ca216-87c1-4157-8f11-517eb3d41fb6	844d2aa2-ca78-486e-a1ad-8bde80e85b00	test@test.com	123456	\N	Test Address	\N	\N	\N	t	2025-08-30 11:24:01.883559	2025-08-30 11:24:01.883559
6734af3a-e679-4fa6-ad86-fec840d1dcb8	01b289b3-4049-467b-b51a-06ad097fb0b0	test@test.com	123456	\N	\N	\N	\N	\N	t	2025-08-30 11:45:49.835862	2025-08-30 11:45:49.835862
139cadc8-4966-4215-8a65-1bba7d077494	96a4b2ee-6186-45b8-95bf-f035d1303e7e	devwpdeveloper@gmail.com	+918233107604	7567567567567	Suit No 1 and 2, Block 3, LSC Row 5,	302017	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	700392a1-8ff5-4a62-b856-2d4cc85e9a38	t	2025-08-30 11:53:53.285004	2025-08-30 11:53:53.285004
47f53ede-56ba-4095-be8b-d7032f61adfc	7a640185-ba7e-4883-9fed-cdf4c06696c6						\N	\N	t	2025-08-30 11:58:55.076709	2025-08-30 11:58:55.076709
04cdb01e-2f88-46b8-b68a-72190eb70a12	b81df84d-6454-4edd-9faa-8fcb777b5348						\N	\N	t	2025-08-30 12:01:00.467662	2025-08-30 12:01:00.467662
	f24cc694-0904-4368-b6a5-d2ca6d5d777e	gfhfghfghfg@sdfsdfsdf.com	hfghfghfgh	hfghfghfghfg		fghfg	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	700392a1-8ff5-4a62-b856-2d4cc85e9a38	t	2025-08-30 12:44:25.532279	2025-08-30 12:44:25.532279
\.


--
-- Data for Name: businesses; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.businesses (id, name, profile_pic_url, business_summary, year_of_establishment, number_of_employees, gstin, mode_of_payment, is_claimed, is_approved_by_admin, is_featured_business, created_at, updated_at) FROM stdin;
	fgfgdfgdfgdfgdfg dfgdfgfh fhdfgg	/objects/uploads/923a604b-ebf6-47f8-95fc-1cccff196b3f		2025	2	676576575667456	{}	t	t	t	2025-08-30 11:13:23.286428	2025-08-30 11:13:23.286428
844d2aa2-ca78-486e-a1ad-8bde80e85b00	Test Business Categories	\N	Test summary	2025	1	TEST123	{}	f	t	f	2025-08-30 11:24:01.782602	2025-08-30 11:24:01.782602
01b289b3-4049-467b-b51a-06ad097fb0b0	Test Categories Business	\N	Testing category saving	\N	\N	\N	{}	f	f	f	2025-08-30 11:45:49.751072	2025-08-30 11:45:49.751072
96a4b2ee-6186-45b8-95bf-f035d1303e7e	fghgfhgfhfghfghfg		hfgh fghfg	2025	1	6666666	{}	t	t	t	2025-08-30 11:53:53.195581	2025-08-30 11:53:53.195581
7a640185-ba7e-4883-9fed-cdf4c06696c6	ghgfhfghfgh		gfhfghfgfghfghfghfghgfhfg	2025	1		{}	f	f	f	2025-08-30 11:58:55.045706	2025-08-30 11:58:55.045706
b81df84d-6454-4edd-9faa-8fcb777b5348	ghgfhgfhfghfghfghfghfghfgh			2025	1		{}	f	f	f	2025-08-30 12:01:00.438643	2025-08-30 12:01:00.438643
f24cc694-0904-4368-b6a5-d2ca6d5d777e	7777hgfhfghfghfgh		ghfgh fghfghfg	2025	1		{}	f	f	f	2025-08-30 12:44:25.357279	2025-08-30 12:44:25.357279
\.


--
-- Data for Name: cities; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.cities (id, name, country_id, is_active, created_at, slug, is_popular, feature_image_url) FROM stdin;
35f75b79-6088-4aa5-9fe3-e37bb4bc7f29	West Midlands	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-28 07:31:33.265199	west-midlands	f	\N
45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	London	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-28 07:31:33.265199	london	f	\N
2c2ba13e-f532-4f6a-a615-ab9a6ec67e44	Manchester	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-28 07:31:33.265199	manchester	f	\N
9ea19a1a-50d4-4908-9c0d-1af28d97e764	Liverpool	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-28 07:31:33.265199	liverpool	f	\N
e72150a6-d1cd-49b2-8197-af81be9a882d	Leeds	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-28 07:31:33.265199	leeds	f	\N
9e215b76-84ed-4737-94e9-e4376d46fb1a	Sydney	d267f173-2309-41f8-b1ce-e29a67df54d8	t	2025-08-29 09:12:21.239007	sydney	f	\N
479d7f28-aa9f-49c0-bd09-1248dbd7792d	Melbourne	d267f173-2309-41f8-b1ce-e29a67df54d8	t	2025-08-29 09:12:21.239007	melbourne	f	\N
0a5899c6-bee4-435a-947d-bf6ccbcea493	Brisbane	d267f173-2309-41f8-b1ce-e29a67df54d8	t	2025-08-29 09:12:21.239007	brisbane	f	\N
e189ae64-7f92-4e68-8aac-eb5277ddfc36	Perth	d267f173-2309-41f8-b1ce-e29a67df54d8	t	2025-08-29 09:12:21.239007	perth	f	\N
f06b4b71-8234-404e-a75f-89fbb6ee437c	Toronto	97aa6714-f6db-437e-98d6-8f9b323475ef	t	2025-08-29 09:12:27.636916	toronto	f	\N
b01cf121-e416-4c4e-8b9f-e79438b66fc4	Vancouver	97aa6714-f6db-437e-98d6-8f9b323475ef	t	2025-08-29 09:12:27.636916	vancouver	f	\N
b75cee78-d46b-4171-86c7-f9b3a919317f	Montreal	97aa6714-f6db-437e-98d6-8f9b323475ef	t	2025-08-29 09:12:27.636916	montreal	f	\N
b4445c26-6bf4-4e6b-959c-c4ee9a86ed1e	Calgary	97aa6714-f6db-437e-98d6-8f9b323475ef	t	2025-08-29 09:12:27.636916	calgary	f	\N
6139007b-eafd-45b1-a06b-f5749671021d	Ottawa	97aa6714-f6db-437e-98d6-8f9b323475ef	t	2025-08-29 09:12:27.636916	ottawa	f	\N
e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	Delhi NCR	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	delhi-ncr	f	\N
1bb9b736-970f-4448-8998-d4640a4eed96	Mumbai	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	mumbai	f	\N
2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	Bangalore	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	bangalore	f	\N
f84435fd-dff0-4e2a-9fbc-71703fb726c8	Chennai	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	chennai	f	\N
8d6d6485-19a2-4903-969f-39111f41b6ee	Kolkata	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	kolkata	f	\N
0e610518-adf1-4a0c-bef6-4e8ab0c62be1	Hyderabad	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-29 09:12:31.602259	hyderabad	f	\N
8cc86846-3110-427a-bf52-33bff4149c38	Birmingham	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-29 09:12:37.467311	birmingham	f	\N
3cd7d672-5185-4cd3-ab74-19f05f5d818a	Glasgow	d531e16b-17a8-4eb1-b835-291218c0b24a	t	2025-08-29 09:12:37.467311	glasgow	f	\N
5292b19a-b99c-468c-830f-5b59d61797d7	New York City	58867062-4f13-4dfa-828f-254560114cef	t	2025-08-29 09:12:39.325885	new-york-city	f	\N
ddc476f4-b386-432b-9fa8-36f8abb0aad8	Los Angeles	58867062-4f13-4dfa-828f-254560114cef	t	2025-08-29 09:12:39.325885	los-angeles	f	\N
5d9846fa-475f-4992-adda-0ce3b4f67124	Chicago	58867062-4f13-4dfa-828f-254560114cef	t	2025-08-29 09:12:39.325885	chicago	f	\N
ff21ca6a-8ff8-4a0c-91ec-a166ca844aa0	Houston	58867062-4f13-4dfa-828f-254560114cef	t	2025-08-29 09:12:39.325885	houston	f	\N
d4431690-0ec7-4ab6-b070-4cf63b4f168f	San Francisco	58867062-4f13-4dfa-828f-254560114cef	t	2025-08-29 09:12:39.325885	san-francisco	f	\N
fdcb7eb1-7bcf-4ace-9101-b23c53d8d085	Pune	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	pune	f	\N
45d44740-743e-49a3-8325-5fb80f72ee0d	Lucknow	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	lucknow	f	\N
f0e45b05-b163-4778-a199-2ff733a892a5	Patna	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	patna	f	\N
83db538e-c8c0-466d-ad6d-3478cfb8b5fc	Jaipur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	jaipur	f	\N
4c4e8c43-eca3-4bd8-a157-ee30e6138685	Indore	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	indore	f	\N
4232df89-e64b-4eb8-94fe-cfed73838d1e	Kochi	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	kochi	f	\N
90b975b7-91dc-4ed4-b44a-979478f4b781	Coimbatore	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	coimbatore	f	\N
71bc954d-3025-4ad9-b277-078112014f03	Nagpur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	nagpur	f	\N
5cebd2ea-d871-41c9-91c9-9b8282d70ce0	Ludhiana	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	ludhiana	f	\N
d047c3f3-e320-42c9-b886-9142b2e1de3d	Agra	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	agra	f	\N
33fe6c70-b182-4f38-8188-d2d1617941c2	Bhubaneshwar	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	bhubaneshwar	f	\N
3a68951a-995f-41fa-8757-eadc8d4dc0bf	Bhopal	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	bhopal	f	\N
e9e9f5b1-ded4-4f40-ae49-c55017b401f0	Guwahati	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	guwahati	f	\N
c78b8f2e-0057-4283-91d9-07584fdce6f2	Surat	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	surat	f	\N
2630e080-7c00-4faf-a46f-1fe460cd420c	Madurai	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	madurai	f	\N
671c3edb-1c0c-4b1d-bea9-16082362b09f	Visakhapatnam	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	visakhapatnam	f	\N
d6aaf704-77d0-4369-9fb2-9d9985ef7742	Sonepat	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	sonepat	f	\N
42c71193-f23a-4fa6-a825-bab10c5c8746	Vadodara	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	vadodara	f	\N
ba1730c8-32fd-4725-aba2-b365664b9b2c	Meerut	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	meerut	f	\N
5fa1b43b-2a23-4bcd-b9fe-e5009a007aef	Thiruvananthapuram	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	thiruvananthapuram	f	\N
a96f92b2-3efe-41dd-9abf-934f4b2df057	Gurgaon	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	gurgaon	f	\N
f4ec5d60-860d-4c98-88a6-cc351b35d22e	Kozhikode	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	kozhikode	f	\N
3286dcae-1eb0-4f01-ba73-56f4c3fdc69e	Varanasi	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	varanasi	f	\N
08534dcb-9d41-4a3a-97ef-05d44079e109	Siliguri	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	siliguri	f	\N
cc5ad181-580f-418f-ab4a-5333012f19e9	Allahabad	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	allahabad	f	\N
46440227-74b4-4c6c-9ec9-7cf3f687233c	Rajkot	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	rajkot	f	\N
f71dd0d5-cbf7-4382-8717-968e2d4cf06c	Ghaziabad	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	ghaziabad	f	\N
bf92cc9c-01c8-47c1-a519-e984f09d4256	Mysore	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	mysore	f	\N
35792979-df44-4c04-9cbb-40734c1cd181	Noida	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	noida	f	\N
e494139b-bb37-4d57-94b7-ceb1909a4ff6	Chandigarh	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	chandigarh	f	\N
a200b95b-a689-467c-813b-f914b5e6c878	Adelaides-my	d267f173-2309-41f8-b1ce-e29a67df54d8	t	2025-08-29 09:12:21.239007	adelaide	f	\N
3022f16d-535f-4d70-b8d9-5a9b1aaabd90	Navi Mumbai	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	navi-mumbai	f	\N
81d3ac7a-f2cf-48db-86f3-9d2d594a28bb	Vijayawada	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	vijayawada	f	\N
2dcd5746-319a-4e15-8a7e-5f971189e0e0	Durgapur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	durgapur	f	\N
43d0008e-e3a9-4e33-9c11-bb92056765d5	Srinagar	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	srinagar	f	\N
b176c51a-0fbb-4454-be3b-f71f63c9dc2b	Nashik	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	nashik	f	\N
f7fba729-3183-4dae-a579-f0719bd405b2	Panipat	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	panipat	f	\N
b9b96e92-b17a-4583-a4ac-a097a95dcc51	Jammu	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	jammu	f	\N
22eccae0-6199-4bf0-8ddc-64644c3072c0	Jodhpur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	jodhpur	f	\N
588049eb-d3d0-400a-8119-a50901ad2d3e	Udaipur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	udaipur	f	\N
ae95c200-ab8a-40c4-b7a4-2aac8b325547	Thane	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	thane	f	\N
25414d32-ddfa-478b-b745-04016e762d98	Raipur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	raipur	f	\N
168e23f0-5552-47e4-b979-445d8819ce18	Amritsar	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	amritsar	f	\N
3ac145fd-8e40-45e6-aeeb-ace75c3cf4f9	Jabalpur	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	jabalpur	f	\N
be8345c0-bde9-428c-bae7-f9887a1acbd5	Ahmedabad	57bd6e1a-04c6-497e-8515-9c2e8445a585	t	2025-08-30 06:32:01.402573	ahmedabad	t	\N
\.


--
-- Data for Name: countries; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.countries (id, name, code, is_active, created_at, feature_image_url) FROM stdin;
58867062-4f13-4dfa-828f-254560114cef	United States	US	t	2025-08-28 07:23:26.488099	\N
d531e16b-17a8-4eb1-b835-291218c0b24a	United Kingdom	UK	t	2025-08-28 07:23:26.488099	\N
57bd6e1a-04c6-497e-8515-9c2e8445a585	India	IN	t	2025-08-28 07:23:26.488099	\N
97aa6714-f6db-437e-98d6-8f9b323475ef	Canada	CA	t	2025-08-28 07:23:26.488099	\N
d267f173-2309-41f8-b1ce-e29a67df54d8	Australia	AU	t	2025-08-28 07:23:26.488099	\N
\.


--
-- Data for Name: leads; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.leads (id, category_id, form_data, contact_info, status, priority, notes, created_at, updated_at, customer_name, customer_email, customer_phone, location, postcode) FROM stdin;
\.


--
-- Data for Name: localities; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.localities (id, name, city_id, is_active, created_at, slug, feature_image_url) FROM stdin;
44112204-774a-45a3-a412-a74bab2d8412	Birmingham	35f75b79-6088-4aa5-9fe3-e37bb4bc7f29	t	2025-08-28 07:31:33.337953	birmingham	\N
817f1f45-c257-4c85-93b0-3a65362421eb	Coventry	35f75b79-6088-4aa5-9fe3-e37bb4bc7f29	t	2025-08-28 07:31:33.337953	coventry	\N
68596ff0-691a-499e-9404-eac18f540dd5	Wolverhampton	35f75b79-6088-4aa5-9fe3-e37bb4bc7f29	t	2025-08-28 07:31:33.337953	wolverhampton	\N
be39d7ba-62be-4b11-90a6-8ba20d4ad8c0	Walsall	35f75b79-6088-4aa5-9fe3-e37bb4bc7f29	t	2025-08-28 07:31:33.337953	walsall	\N
8f12881e-03ea-41fc-b54e-40866f0ee75a	Bondi	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	bondi	\N
3752a61b-3241-42c0-b82e-d7dcf8154a8b	Parramatta	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	parramatta	\N
b6ac95d0-699a-4905-8d7c-6966227837cd	Blacktown	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	blacktown	\N
8972e009-5a0c-4a62-93f6-455dbc7c00d1	Manly	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	manly	\N
793594eb-1d30-4f8c-910e-8b98dc8e1a9a	Chatswood	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	chatswood	\N
fcf453ee-7af6-4284-8700-1c64a0e6077f	Penrith	9e215b76-84ed-4737-94e9-e4376d46fb1a	t	2025-08-29 09:12:51.675298	penrith	\N
3e4cc096-926e-4706-a1bb-3de2d559ee2b	St Kilda	479d7f28-aa9f-49c0-bd09-1248dbd7792d	t	2025-08-29 09:12:51.675298	st-kilda	\N
01ca493b-c3d9-4349-b487-2224107785e0	Carlton	479d7f28-aa9f-49c0-bd09-1248dbd7792d	t	2025-08-29 09:12:51.675298	carlton	\N
ce895c08-73a3-433d-aee3-3e78f8c096c1	Richmond	479d7f28-aa9f-49c0-bd09-1248dbd7792d	t	2025-08-29 09:12:51.675298	richmond	\N
76f563bf-18b3-4274-8296-fb3a21244b43	South Yarra	479d7f28-aa9f-49c0-bd09-1248dbd7792d	t	2025-08-29 09:12:51.675298	south-yarra	\N
9b5307d5-4670-4ae3-aa07-eeb2c4f195fc	Docklands	479d7f28-aa9f-49c0-bd09-1248dbd7792d	t	2025-08-29 09:12:51.675298	docklands	\N
d273892f-43c5-400b-a1d2-3da574a5aa41	Fortitude Valley	0a5899c6-bee4-435a-947d-bf6ccbcea493	t	2025-08-29 09:12:51.675298	fortitude-valley	\N
c8a35254-cce6-4f5a-b7ce-fdd1bbd9d316	South Brisbane	0a5899c6-bee4-435a-947d-bf6ccbcea493	t	2025-08-29 09:12:51.675298	south-brisbane	\N
55273c6e-939a-4005-92e2-f309f4e47d1e	New Farm	0a5899c6-bee4-435a-947d-bf6ccbcea493	t	2025-08-29 09:12:51.675298	new-farm	\N
72ce885d-b366-4048-8d69-bb3f6c33c41a	Indooroopilly	0a5899c6-bee4-435a-947d-bf6ccbcea493	t	2025-08-29 09:12:51.675298	indooroopilly	\N
dfc86f1b-1040-418d-84d0-32073b78b271	Fremantle	e189ae64-7f92-4e68-8aac-eb5277ddfc36	t	2025-08-29 09:13:08.791526	fremantle	\N
f79c559d-0328-4292-b6cc-4530c6872e5a	Subiaco	e189ae64-7f92-4e68-8aac-eb5277ddfc36	t	2025-08-29 09:13:08.791526	subiaco	\N
9dde2422-905c-4923-9029-976369837ab2	Joondalup	e189ae64-7f92-4e68-8aac-eb5277ddfc36	t	2025-08-29 09:13:08.791526	joondalup	\N
a07cbb01-61e6-4a20-9fda-da54812ca940	Cottesloe	e189ae64-7f92-4e68-8aac-eb5277ddfc36	t	2025-08-29 09:13:08.791526	cottesloe	\N
0c52cbae-49c4-4160-88e1-eee8bc519e88	Glenelg	a200b95b-a689-467c-813b-f914b5e6c878	t	2025-08-29 09:13:08.791526	glenelg	\N
541145f0-ced1-4a92-9636-207baf41deca	North Adelaide	a200b95b-a689-467c-813b-f914b5e6c878	t	2025-08-29 09:13:08.791526	north-adelaide	\N
88a36126-4137-4558-b7bc-a84e32deb921	Norwood	a200b95b-a689-467c-813b-f914b5e6c878	t	2025-08-29 09:13:08.791526	norwood	\N
a97e6db1-bfc0-409a-a23d-b8b91772bb9d	Prospect	a200b95b-a689-467c-813b-f914b5e6c878	t	2025-08-29 09:13:08.791526	prospect	\N
25aad5c3-47a1-46eb-8393-6980ccfc653e	Downtown	f06b4b71-8234-404e-a75f-89fbb6ee437c	t	2025-08-29 09:13:08.791526	downtown-toronto	\N
9b60d722-7d69-4f32-bb9f-42ff043b46ef	Scarborough	f06b4b71-8234-404e-a75f-89fbb6ee437c	t	2025-08-29 09:13:08.791526	scarborough	\N
49dc4b00-cb8c-4d42-9d82-8fbfe44d4ba9	North York	f06b4b71-8234-404e-a75f-89fbb6ee437c	t	2025-08-29 09:13:08.791526	north-york	\N
5ba5bd06-e322-46bd-b347-e26ba25f7c40	Etobicoke	f06b4b71-8234-404e-a75f-89fbb6ee437c	t	2025-08-29 09:13:08.791526	etobicoke	\N
8a66645b-3e41-413b-afdb-1d83925ae20d	Yorkville	f06b4b71-8234-404e-a75f-89fbb6ee437c	t	2025-08-29 09:13:08.791526	yorkville	\N
b2c8784c-b03e-4760-bb90-228ad3a1c4b8	Downtown	b01cf121-e416-4c4e-8b9f-e79438b66fc4	t	2025-08-29 09:13:16.682223	downtown-vancouver	\N
eee3bfc5-2a06-45ed-941e-4e5b6a03c129	Richmond	b01cf121-e416-4c4e-8b9f-e79438b66fc4	t	2025-08-29 09:13:16.682223	richmond-vancouver	\N
d6c4a97d-b26f-4234-b239-4e6df7972828	Burnaby	b01cf121-e416-4c4e-8b9f-e79438b66fc4	t	2025-08-29 09:13:16.682223	burnaby	\N
d3dcd7d4-7cec-481e-a42a-350a599fb058	Surrey	b01cf121-e416-4c4e-8b9f-e79438b66fc4	t	2025-08-29 09:13:16.682223	surrey	\N
e2168ea3-9dec-4e7d-94f5-489a8831b600	Kitsilano	b01cf121-e416-4c4e-8b9f-e79438b66fc4	t	2025-08-29 09:13:16.682223	kitsilano	\N
0c1d769e-c76c-45c7-a2a0-daf610a629c8	Old Montreal	b75cee78-d46b-4171-86c7-f9b3a919317f	t	2025-08-29 09:13:16.682223	old-montreal	\N
761dd7dd-1a86-46c7-aa1e-ffdad8c47181	Plateau Mont-Royal	b75cee78-d46b-4171-86c7-f9b3a919317f	t	2025-08-29 09:13:16.682223	plateau-mont-royal	\N
580affe2-90de-46f4-91f6-e1474a3f886c	Laval	b75cee78-d46b-4171-86c7-f9b3a919317f	t	2025-08-29 09:13:16.682223	laval	\N
d05c5746-8db3-4b60-9134-b236c0dedb8e	Westmount	b75cee78-d46b-4171-86c7-f9b3a919317f	t	2025-08-29 09:13:16.682223	westmount	\N
d5274678-0a63-4a7f-ab9f-049fd009e4be	Downtown	b4445c26-6bf4-4e6b-959c-c4ee9a86ed1e	t	2025-08-29 09:13:16.682223	downtown-calgary	\N
3f36e4f7-0479-4665-8499-25f879cf51a7	Beltline	b4445c26-6bf4-4e6b-959c-c4ee9a86ed1e	t	2025-08-29 09:13:16.682223	beltline	\N
90dfee58-347f-4a37-8b67-5175ad30e9dc	Kensington	b4445c26-6bf4-4e6b-959c-c4ee9a86ed1e	t	2025-08-29 09:13:16.682223	kensington	\N
c0c9229e-e794-49a4-9e8a-60aef9fe76fa	Bridgeland	b4445c26-6bf4-4e6b-959c-c4ee9a86ed1e	t	2025-08-29 09:13:16.682223	bridgeland	\N
d444cdaf-4bc1-4fc1-97af-7a7a8e6abe38	ByWard Market	6139007b-eafd-45b1-a06b-f5749671021d	t	2025-08-29 09:13:16.682223	byward-market	\N
edeaf0d2-224b-4472-8a83-5e1103b2a510	Kanata	6139007b-eafd-45b1-a06b-f5749671021d	t	2025-08-29 09:13:16.682223	kanata	\N
ba1043cd-f5a9-443e-923d-e976c5e3b012	Nepean	6139007b-eafd-45b1-a06b-f5749671021d	t	2025-08-29 09:13:16.682223	nepean	\N
e72ee7a3-2651-4367-bad8-c86985b3eda4	Orleans	6139007b-eafd-45b1-a06b-f5749671021d	t	2025-08-29 09:13:16.682223	orleans	\N
69d6984d-5aa3-4494-8ac6-164835ef624d	Connaught Place	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	connaught-place	\N
cdc7ad9d-47ba-4a5b-bfbc-eeea44529858	Karol Bagh	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	karol-bagh	\N
be4a676f-21db-464e-a4e6-3802db7d7079	Lajpat Nagar	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	lajpat-nagar	\N
6f2c02d5-0ef1-45dc-ad86-748bffebd8a5	Saket	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	saket	\N
5e81c101-6732-4a15-8b89-cc5aa328b8ad	Dwarka	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	dwarka	\N
d7ed4a3f-da27-4546-a9ef-91f3a458c04f	Noida	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	noida	\N
19d96760-60b4-416b-836c-8b05c5a7689b	Gurgaon	e2d7cf64-7a9b-4ed9-9b57-b5f14f697b61	t	2025-08-29 09:13:30.809463	gurgaon	\N
e3cb6809-6f61-4056-a02c-d96324ff3daf	Andheri	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	andheri	\N
95c9c4f8-f7e7-4030-a760-a929c2150210	Bandra	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	bandra	\N
ca7474f3-62c5-48e9-bc75-6451ffe87cde	Juhu	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	juhu	\N
9be2aa85-dcce-4553-bd65-7f05a848aed1	Dadar	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	dadar	\N
30fcf8a6-5653-4389-a2cd-0a76a9438d73	Colaba	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	colaba	\N
f423b0f1-4ee2-494e-b2e2-09604763cf5d	Borivali	1bb9b736-970f-4448-8998-d4640a4eed96	t	2025-08-29 09:13:30.809463	borivali	\N
1d6d4590-2a94-4d1f-8a3d-ec9a7ce3f580	Whitefield	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	t	2025-08-29 09:13:41.634379	whitefield	\N
20531999-3092-4bb2-9010-31a270156a0e	Koramangala	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	t	2025-08-29 09:13:41.634379	koramangala	\N
256e401e-2262-4fd4-89cd-c4b4b439f7aa	Indiranagar	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	t	2025-08-29 09:13:41.634379	indiranagar	\N
700392a1-8ff5-4a62-b856-2d4cc85e9a38	Jayanagar	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	t	2025-08-29 09:13:41.634379	jayanagar	\N
dc6a80a1-2eba-4407-b894-daab329df3f1	MG Road	2eef74bc-8ea9-4ee9-9bd0-140b7bebc6f2	t	2025-08-29 09:13:41.634379	mg-road	\N
ea377195-5b2d-4f9f-853d-8cde7216ad6a	T. Nagar	f84435fd-dff0-4e2a-9fbc-71703fb726c8	t	2025-08-29 09:13:41.634379	t-nagar	\N
01676683-5054-447b-a3f1-3c0db5ffc417	Velachery	f84435fd-dff0-4e2a-9fbc-71703fb726c8	t	2025-08-29 09:13:41.634379	velachery	\N
50a3df5b-d3f8-4d91-9885-4161950e940c	Anna Nagar	f84435fd-dff0-4e2a-9fbc-71703fb726c8	t	2025-08-29 09:13:41.634379	anna-nagar	\N
296e464e-c4f9-402a-b831-c2f945af8126	Mylapore	f84435fd-dff0-4e2a-9fbc-71703fb726c8	t	2025-08-29 09:13:41.634379	mylapore	\N
32db8c24-daa9-4933-a0b8-bc65b830541f	Park Street	8d6d6485-19a2-4903-969f-39111f41b6ee	t	2025-08-29 09:13:41.634379	park-street	\N
4618291d-3df1-430d-94c3-0e03e99b8fec	Salt Lake	8d6d6485-19a2-4903-969f-39111f41b6ee	t	2025-08-29 09:13:41.634379	salt-lake	\N
2021de98-142d-4abb-8efd-2f48a1f003e0	Howrah	8d6d6485-19a2-4903-969f-39111f41b6ee	t	2025-08-29 09:13:41.634379	howrah	\N
9bae4972-c410-4577-839a-dd8049a4e62e	New Town	8d6d6485-19a2-4903-969f-39111f41b6ee	t	2025-08-29 09:13:41.634379	new-town	\N
8a788397-0689-4dd3-8e7e-f8250e6f3c52	Banjara Hills	0e610518-adf1-4a0c-bef6-4e8ab0c62be1	t	2025-08-29 09:13:41.634379	banjara-hills	\N
bc0ce0e8-70e4-4fad-9363-ba7fd0afb0cd	Jubilee Hills	0e610518-adf1-4a0c-bef6-4e8ab0c62be1	t	2025-08-29 09:13:41.634379	jubilee-hills	\N
4556e75f-fa80-4481-9dd8-0fd62951b3de	HITEC City	0e610518-adf1-4a0c-bef6-4e8ab0c62be1	t	2025-08-29 09:13:41.634379	hitec-city	\N
56932f1b-290e-43ce-842d-073eb458104e	Secunderabad	0e610518-adf1-4a0c-bef6-4e8ab0c62be1	t	2025-08-29 09:13:41.634379	secunderabad	\N
3f0d0781-4f4e-4ebc-971c-9340d137fc01	Chelsea	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	chelsea	\N
27ecf9c1-b268-49ae-a4a3-9cc3dd957d58	Kensington	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	kensington-london	\N
ddf97555-c3d4-4370-af67-02d498622087	Shoreditch	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	shoreditch	\N
203aca3b-8824-4ccd-82e6-03f3f0c05b09	Camden	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	camden	\N
010d9ee9-1950-40e4-9a49-e620bbbf4930	Greenwich	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	greenwich	\N
16750130-e09d-4d4b-a44b-4b2d807c1512	Canary Wharf	45f6ab5a-0f8c-4cfb-a3af-7bc6b787a69e	t	2025-08-29 09:13:57.698696	canary-wharf	\N
8705e866-4c75-44a5-81c4-985ba27e960d	Edgbaston	8cc86846-3110-427a-bf52-33bff4149c38	t	2025-08-29 09:13:57.698696	edgbaston	\N
f2f28c7f-3228-40e9-97fd-7d6dc1d50a6a	Digbeth	8cc86846-3110-427a-bf52-33bff4149c38	t	2025-08-29 09:13:57.698696	digbeth	\N
a1f0ccbe-ad02-4884-ab96-3707605eca01	Moseley	8cc86846-3110-427a-bf52-33bff4149c38	t	2025-08-29 09:13:57.698696	moseley	\N
6a61bd91-9f21-4c17-bd14-d598ccb2e6b7	Jewellery Quarter	8cc86846-3110-427a-bf52-33bff4149c38	t	2025-08-29 09:13:57.698696	jewellery-quarter	\N
cf2ea592-7ebd-43dc-9c4b-db4467f8ed5a	Didsbury	2c2ba13e-f532-4f6a-a615-ab9a6ec67e44	t	2025-08-29 09:13:57.698696	didsbury	\N
f53a04e0-a1f4-41f8-9ceb-a3d0674410d2	Salford	2c2ba13e-f532-4f6a-a615-ab9a6ec67e44	t	2025-08-29 09:13:57.698696	salford	\N
a182e927-8d4c-484f-8512-ea030d066641	Northern Quarter	2c2ba13e-f532-4f6a-a615-ab9a6ec67e44	t	2025-08-29 09:13:57.698696	northern-quarter	\N
69b5dbe4-3e78-4f99-8662-3890abb692b7	Rusholme	2c2ba13e-f532-4f6a-a615-ab9a6ec67e44	t	2025-08-29 09:13:57.698696	rusholme	\N
936e3e53-adde-4c1e-9e07-7856eda24a3b	Anfield	9ea19a1a-50d4-4908-9c0d-1af28d97e764	t	2025-08-29 09:14:08.074351	anfield	\N
09cc6fe4-0dc9-4be3-99a6-10382d316e6a	Everton	9ea19a1a-50d4-4908-9c0d-1af28d97e764	t	2025-08-29 09:14:08.074351	everton	\N
62435c55-87fc-4e1d-a3ba-7ad0dba76c48	Toxteth	9ea19a1a-50d4-4908-9c0d-1af28d97e764	t	2025-08-29 09:14:08.074351	toxteth	\N
33f61d42-48ba-4853-8639-63cd649c6c16	Baltic Triangle	9ea19a1a-50d4-4908-9c0d-1af28d97e764	t	2025-08-29 09:14:08.074351	baltic-triangle	\N
354fb21d-06cc-42a7-b0ac-e80752d40c7e	West End	3cd7d672-5185-4cd3-ab74-19f05f5d818a	t	2025-08-29 09:14:08.074351	west-end-glasgow	\N
569ae80b-7ffa-429e-846d-90026ad3a9b3	Merchant City	3cd7d672-5185-4cd3-ab74-19f05f5d818a	t	2025-08-29 09:14:08.074351	merchant-city	\N
92032708-98ba-4ef2-b1d4-5458761285bf	Finnieston	3cd7d672-5185-4cd3-ab74-19f05f5d818a	t	2025-08-29 09:14:08.074351	finnieston	\N
48ac48c0-ea5d-4a11-af75-b706ece8c13e	Harlem	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	harlem	\N
747ab042-c334-49db-bcc6-a30503e2e18a	Soho	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	soho	\N
c1222e67-8a8d-4968-a7b3-9059dc60ad36	Upper East Side	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	upper-east-side	\N
9e8c1e91-2a2c-4bd0-a71d-fb00647f12d3	Williamsburg	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	williamsburg	\N
030debbe-f464-4675-a9cb-938a8f691cd1	Brooklyn Heights	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	brooklyn-heights	\N
a4b423e3-3876-4e8a-9e3f-a0b5801a04ba	Flushing	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	flushing	\N
5045486d-8740-4af4-99f4-fb5301d91448	Astoria	5292b19a-b99c-468c-830f-5b59d61797d7	t	2025-08-29 09:14:08.074351	astoria	\N
01238476-5c91-45b5-8003-6e0ee5e14cea	Hollywood	ddc476f4-b386-432b-9fa8-36f8abb0aad8	t	2025-08-29 09:14:26.658249	hollywood	\N
2b908de2-85ec-45bb-bb7f-d6061e56be19	Beverly Hills	ddc476f4-b386-432b-9fa8-36f8abb0aad8	t	2025-08-29 09:14:26.658249	beverly-hills	\N
3a8d823a-083d-439d-b09f-a09bac4e5698	Santa Monica	ddc476f4-b386-432b-9fa8-36f8abb0aad8	t	2025-08-29 09:14:26.658249	santa-monica	\N
a694b9d3-9177-4ad9-bf66-1ce77723c5cd	Downtown LA	ddc476f4-b386-432b-9fa8-36f8abb0aad8	t	2025-08-29 09:14:26.658249	downtown-la	\N
e20d7fb0-bb5b-4169-b7c1-8e1a4ea4248e	Venice	ddc476f4-b386-432b-9fa8-36f8abb0aad8	t	2025-08-29 09:14:26.658249	venice	\N
bf965331-dd57-4c00-9804-0df40387044b	Lincoln Park	5d9846fa-475f-4992-adda-0ce3b4f67124	t	2025-08-29 09:14:26.658249	lincoln-park	\N
2f1f9d2e-8f77-4f93-8d89-3392273ff2ed	Hyde Park	5d9846fa-475f-4992-adda-0ce3b4f67124	t	2025-08-29 09:14:26.658249	hyde-park	\N
8d94637a-5711-4e15-b377-870bba5251d0	Wicker Park	5d9846fa-475f-4992-adda-0ce3b4f67124	t	2025-08-29 09:14:26.658249	wicker-park	\N
a201b23e-e6f5-4772-ac82-5259781d051e	The Loop	5d9846fa-475f-4992-adda-0ce3b4f67124	t	2025-08-29 09:14:26.658249	the-loop	\N
b9caedcc-7dea-46a5-9f3b-7c42dece779e	Downtown	ff21ca6a-8ff8-4a0c-91ec-a166ca844aa0	t	2025-08-29 09:14:26.658249	downtown-houston	\N
4c2418ec-499b-4c1f-94d2-c5beca580878	Midtown	ff21ca6a-8ff8-4a0c-91ec-a166ca844aa0	t	2025-08-29 09:14:26.658249	midtown	\N
b3bd05e4-a51d-4c87-b48c-6e9fc7fa55e2	Montrose	ff21ca6a-8ff8-4a0c-91ec-a166ca844aa0	t	2025-08-29 09:14:26.658249	montrose	\N
0fd47aba-5a84-4271-a38d-896d651b273d	The Heights	ff21ca6a-8ff8-4a0c-91ec-a166ca844aa0	t	2025-08-29 09:14:26.658249	the-heights	\N
9bb173b5-eb46-408d-9485-08ef256f2e78	Chinatown	d4431690-0ec7-4ab6-b070-4cf63b4f168f	t	2025-08-29 09:14:26.658249	chinatown	\N
bfdc8162-34b2-4dc0-ba8b-c0c66ae3dc62	Mission District	d4431690-0ec7-4ab6-b070-4cf63b4f168f	t	2025-08-29 09:14:26.658249	mission-district	\N
462ee22e-af4d-47a1-8d9c-cba7dead6c04	Fisherman's Wharf	d4431690-0ec7-4ab6-b070-4cf63b4f168f	t	2025-08-29 09:14:26.658249	fishermans-wharf	\N
aec2c4f8-a766-41a5-9967-2b7cbe49cbc3	SoMa	d4431690-0ec7-4ab6-b070-4cf63b4f168f	t	2025-08-29 09:14:26.658249	soma	\N
\.


--
-- Data for Name: professionals; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.professionals (id, name, company_name, email, phone_number, has_website, company_size, service_area, postcode, service_radius, status, notes, created_at, updated_at) FROM stdin;
5e9905a5-6557-4083-9f78-831717de0f68	John Doe	\N	john@example.com	\N	f	self-employed	nationwide	\N	\N	pending	\N	2025-08-29 09:51:36.379996	2025-08-29 09:51:36.379996
c1c332bc-6870-4301-9ce8-60de215c4591	Test Professional 2	Test Company	test2@example.com	\N	f	2-10	local	SW1A 1AA	25	pending	\N	2025-08-29 09:53:08.040884	2025-08-29 09:53:08.040884
a69cdd41-a8cd-4487-8196-c25988f05f31	Sarah Wilson	Wilson Design Studio	sarah@example.com	+44 123 456 789	t	11-50	local	M1 1AA	15	pending	\N	2025-08-29 09:56:12.395381	2025-08-29 09:56:12.395381
\.


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.reviews (id, customer_name, rating, review_text, country_id, "position", is_active, created_at, updated_at, category_ids) FROM stdin;
d95fa1b2-4f07-4417-9127-6de62cb8f0c2	James Wilson	5	Outstanding business consulting service! Really helped streamline our operations and improve profitability. Highly recommended for any business looking to grow.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
f69c4730-c978-45f9-8184-32d84db8bca1	Sarah Thompson	5	Exceptional strategic guidance that transformed our company. The consultant provided clear actionable insights that delivered immediate results.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
b1044755-15e4-40e6-8a13-88ef5c0fc821	Michael Chen	5	Professional and knowledgeable business advisor. Helped us navigate complex challenges and achieve our goals faster than expected.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
a35fcd90-7e93-4be5-a6c5-978d23daa35c	David MacDonald	5	Brilliant business consulting experience! The advisor understood our industry perfectly and provided valuable strategic direction.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
712ada54-d7cb-4b58-88bf-90fbfaa5c47b	Jennifer Smith	5	Excellent business guidance that exceeded expectations. Professional, thorough, and results-driven approach to consulting.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
8e09b318-e0ae-41f7-8e20-c93ee43e83d0	Robert Johnson	5	Top-notch business consulting service! Helped us restructure efficiently and improve our bottom line significantly.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
3635ac49-4bbf-4348-8c87-a8dd6f7b720c	Priya Sharma	5	Amazing business consultant who provided incredible insights for our startup. Professional service with excellent results.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
a03cc69c-6e9e-4139-807e-2c274a919586	Rajesh Kumar	5	Outstanding business advisory services! Helped us scale our operations and enter new markets successfully.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
a5133967-4c22-4689-a46a-a25c36d7dced	Anita Patel	5	Exceptional business consulting experience. The advisor provided strategic direction that transformed our company culture.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
4d6a65eb-a3c9-453a-8bf9-ebd3441f1f8d	Oliver Davies	5	Brilliant business consultant! Provided excellent strategic advice that helped us achieve remarkable growth in challenging times.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
0fedc7f6-19e6-4c19-bd0d-7839f6dcc52d	Emily Watson	5	Professional and insightful business consulting service. Delivered practical solutions that improved our operational efficiency.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
2eaa76f4-3b16-4f67-99ef-8add7eba64f2	Thomas Brown	5	Excellent business advisor who understood our needs perfectly. Strategic guidance led to significant improvements in performance.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
973f3c9b-2bfe-46f2-bf16-b06978222c5d	Ashley Miller	5	Outstanding business consulting service! The advisor provided clear direction and helped us achieve our ambitious goals.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
e9a43e04-731f-402d-abdb-8d009d522900	Brandon Davis	5	Exceptional business guidance that transformed our operations. Professional, knowledgeable, and results-oriented consultant.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
ca9448f1-df4f-41b1-a54d-5624ab76f3f6	Jessica Garcia	5	Amazing business consulting experience! Helped us streamline processes and significantly improve our market position.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:06.142996	2025-08-29 13:16:06.142996	{e491a974-7551-403c-92e5-0ed254442b80}
8ef3ec03-6bb2-4568-b169-e9cbb90dbedb	Kate Anderson	5	Absolutely fantastic catering service! The food was delicious and beautifully presented. Perfect for our corporate event.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
cd13da76-72a9-414b-ad8f-ee4dac8fb23e	Mark Stevens	5	Outstanding catering experience! Professional service, amazing flavors, and seamless delivery. Highly recommended for any event.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
d3b12ad4-9aaf-4771-bc20-a3a06f305a9d	Lisa Williams	5	Exceptional catering service that exceeded all expectations. The team was professional and the food was absolutely incredible.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
c1a3501d-e78a-496d-88af-8cd5d989be14	Pierre Dubois	5	Incredible catering service! The menu was diverse and delicious. Perfect execution for our wedding celebration.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
b4350741-2bb9-49fa-b32f-c54c49d109a2	Marie Tremblay	5	Excellent catering experience! Professional staff, outstanding food quality, and impeccable presentation throughout the event.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
e89fbf98-9820-4a7e-8138-ad8705430ddf	Jean Leclerc	5	Amazing catering service that made our corporate function memorable. Fresh ingredients and creative presentation.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
27241aef-b16d-40b2-a21a-bc53af69c097	Meera Reddy	5	Outstanding catering service with authentic flavors! The team handled our large family gathering with complete professionalism.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
a4f12c39-2d11-4c36-b3dc-b20d67f58ebe	Vikram Singh	5	Exceptional catering experience! Traditional recipes prepared with modern presentation. Perfect for our cultural celebration.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
2600c309-e1d2-4947-87d0-25d78e38ba66	Kavya Krishnan	5	Amazing catering service that delivered beyond expectations. Fresh, flavorful, and beautifully arranged dishes.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
2bd9ebaf-5ccb-42a8-9dee-788fe22571b9	Sophie Taylor	5	Brilliant catering service! Elegant presentation and exquisite flavors made our anniversary celebration truly special.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
c387d7c2-93a0-40c9-b26a-67c28282e63b	James Mitchell	5	Excellent catering experience with traditional British cuisine done to perfection. Professional service throughout.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
d6cda72c-380b-4b5b-ae1a-198699d1c455	Rebecca Clark	5	Outstanding catering service that impressed all our guests. Creative menu options and flawless execution.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
3acab696-1464-4dfd-9fa8-139634af44ec	Madison White	5	Amazing catering service! The food was absolutely delicious and the presentation was restaurant-quality. Perfect for our event.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
305e73b5-c693-46ad-b17c-d11bc6f8f66c	Tyler Rodriguez	5	Exceptional catering experience that made our company party unforgettable. Great variety and outstanding taste.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
74bd90a0-e421-4d94-80c5-b5c0d7afee68	Samantha Lee	5	Outstanding catering service with creative presentation and amazing flavors. Highly professional team.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:31.920808	2025-08-29 13:16:31.920808	{138ef65d-495c-4dbb-ba36-db695570d402}
24a08434-61e8-4af0-8cca-82a5d9b21898	Emma Clarke	5	Incredible house cleaning service! They transformed our home and left everything spotless. Professional and reliable team.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
940ffb67-ab3e-4308-9ec3-519a6f28a044	Daniel Wright	5	Outstanding cleaning service that exceeded expectations. Thorough, efficient, and used eco-friendly products.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
c4fe4f78-3a16-4e9a-bfa7-760cf24860d9	Rachel Green	5	Amazing house cleaning experience! Every corner was spotless and the team was incredibly professional.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
1eed5c70-b597-4b77-bb97-e3fcb671aa6c	Alexandre Martin	5	Excellent house cleaning service! Reliable, thorough, and always arrives on time. Our home has never looked better.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
6cd2f462-aa38-444a-abcd-0d12eb8404a9	Catherine Roy	5	Professional cleaning service that delivers consistent quality. Trustworthy team that takes great care of our home.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
9d21d538-e8f5-42a9-aaa3-7b7ae6d89a0e	Michel Gagnon	5	Outstanding house cleaning experience! Detailed work and excellent customer service. Highly recommended.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
e753429a-5121-421f-b336-8ea1fd2c6c60	Deepika Gupta	5	Amazing house cleaning service! Professional team that pays attention to every detail. Our home sparkles after each visit.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
a4764215-a867-4c0b-8d65-afa5afc78760	Arjun Mehta	5	Exceptional cleaning service with reliable staff. They use quality products and leave our house immaculate.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
2955e010-b3fd-4cb9-81ca-9e7d9dd7c800	Nisha Agarwal	5	Outstanding house cleaning experience! Thorough, professional, and always delivers excellent results.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
e783bc84-23fd-4f39-b974-3703099459f8	Charlotte Evans	5	Brilliant house cleaning service! Meticulous attention to detail and consistently excellent results. Highly professional.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
10242223-81b9-4610-8798-02a56c205483	William Harris	5	Excellent cleaning service that transforms our home every visit. Reliable, thorough, and reasonably priced.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
25625201-5cec-445e-9161-57ecf591c45c	Olivia Turner	5	Amazing house cleaning experience! Professional team that leaves our home spotless and fresh every time.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
042b9afd-a3fd-462b-a0de-3191164779df	Chloe Johnson	5	Outstanding house cleaning service! They go above and beyond to ensure every detail is perfect. Highly recommended.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
bde96548-aa0a-4d8d-81a4-9e88d136769b	Ethan Thompson	5	Exceptional cleaning service that consistently delivers amazing results. Professional, reliable, and thorough.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
0fc53cf8-fd5d-4d9e-a025-5860a310e55f	Sophia Martinez	5	Amazing house cleaning experience! The team is detail-oriented and always leaves our home immaculate.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:16:47.756134	2025-08-29 13:16:47.756134	{f553f8aa-d668-45b6-8f04-7fd16206d311}
dda3c8b0-d8d3-4484-940f-8f05f00cdab2	Jake Morrison	5	Outstanding personal trainer! Helped me achieve my fitness goals with customized workouts and constant motivation. Highly professional.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
54b0cd86-46b1-4012-9927-934515be39b6	Natalie Cooper	5	Amazing personal training experience! Professional, knowledgeable, and created a perfect workout plan for my needs.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
347cd1bc-ca9d-4eea-96d6-c7fa256ed303	Ben Tucker	5	Exceptional personal trainer who helped me transform my fitness level. Great motivation and expert guidance throughout.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
5512560c-04a0-4198-bdc2-15ff61833a7a	Lucas Belanger	5	Incredible personal trainer! Professional approach with personalized workouts that delivered amazing results. Highly recommended.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
3e722d8c-d9a4-4fd9-b33d-23b12a0f01e2	Sophie Bouchard	5	Excellent personal training service! Knowledgeable trainer who adapted workouts to my fitness level and goals perfectly.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
ce3f5081-d0ce-4666-a481-aed53f426876	Gabriel Moreau	5	Outstanding personal trainer who motivated me to achieve results I never thought possible. Professional and encouraging.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
0d9b545f-87de-4498-b1d8-b40124a5fcf5	Rohit Malhotra	5	Amazing personal trainer who transformed my fitness journey! Expert knowledge and personalized approach delivered excellent results.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
e59ca508-830e-4e9d-b96a-ce3e378f0761	Sneha Kapoor	5	Exceptional personal training experience! Professional trainer who understood my goals and created the perfect fitness plan.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
0952b2dc-90bd-4d8f-a4c6-e71d3b89161f	Karan Joshi	5	Outstanding personal trainer with excellent expertise! Helped me build strength and confidence through structured workouts.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
a5f1fe39-9727-4de2-93a7-dd07fa4bc25c	Harry Richardson	5	Brilliant personal trainer! Professional, motivating, and created workouts perfectly tailored to my fitness objectives. Excellent service.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
29cbdd2f-1749-4654-95ff-581a3274775d	Grace Thompson	5	Excellent personal training experience! Knowledgeable trainer who helped me achieve my fitness goals with expert guidance.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
a735fae5-74e3-403a-ac79-4abdcfbe0b73	Noah Baker	5	Amazing personal trainer who provided consistent motivation and professional expertise. Transformed my approach to fitness.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
618f3459-ec6a-4de6-9155-285e6ad1380f	Connor Williams	5	Outstanding personal trainer! Professional expertise combined with great motivation. Achieved my fitness goals faster than expected.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
fd185cb7-9ecd-48a2-ae42-3fc69f717172	Hannah Davis	5	Exceptional personal training service! Customized workouts and constant encouragement helped me reach new fitness levels.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
50b826a5-11f1-4865-a5a6-aeeff63f76a4	Logan Anderson	5	Amazing personal trainer who delivered incredible results! Professional, knowledgeable, and always motivating. Highly recommended.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:18.047797	2025-08-29 13:17:18.047797	{08b64b0b-c6a5-469f-9e58-4fdc27813e03}
6ba681d9-96d7-4552-923d-e361d97cfb01	Ryan Phillips	5	Outstanding web development service! Created a professional website that perfectly represents our business. Excellent technical skills.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
d14b8b1c-739d-4151-b6b0-2360db77c412	Amy Foster	5	Amazing web developer who delivered beyond expectations! Modern design, fast loading times, and great user experience.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
1b97af1c-ff30-4ff8-bf7b-2fc1b807e1f7	Simon Walsh	5	Exceptional web development experience! Professional, creative, and delivered a website that boosted our online presence significantly.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
89c5cd7f-4d6e-4c6f-b4fc-f1c3ad78bd69	Olivier Lavoie	5	Incredible web development service! Built a responsive website with excellent functionality. Professional and reliable developer.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
a8f6cca7-e4d8-4443-895d-ad6f293a5dd9	Isabelle Cote	5	Excellent web developer who created a stunning website for our business! Modern design and seamless user experience.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
aea42b31-7ac6-43ca-a988-b21b3877d15d	Antoine Rousseau	5	Outstanding web development experience! Delivered a high-quality website on time with excellent attention to detail.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
052e1b73-e02b-4240-83d4-d0b05fdfc638	Amit Verma	5	Amazing web developer who created an exceptional website for our company! Professional coding and innovative design solutions.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
b0935e96-e7e1-4940-86e2-87f5badedce6	Pooja Nair	5	Exceptional web development service! Built a fast, responsive website with excellent functionality and modern design.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
5ae37b3f-6b22-4410-89f2-3b8adc0cf24b	Sanjay Shah	5	Outstanding web developer with excellent technical skills! Delivered a professional website that exceeded our expectations.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
6679ea23-c668-42c7-a89d-8df56fecb5f1	George Walker	5	Brilliant web development service! Created a professional website with excellent SEO optimization. Highly technical and creative.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
817d2329-6549-4eb5-8ca1-1855693c1c4a	Poppy Jones	5	Excellent web developer who built an amazing website for our startup! Modern design and flawless functionality.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
e6ea25e8-d9d8-4dfc-a73e-895df0c5524c	Charlie Wood	5	Amazing web development experience! Professional developer who delivered a high-performance website with great user interface.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
0644c355-a754-4a2e-9ae4-97d95f732f87	Jordan Taylor	5	Outstanding web developer! Created a stunning website with modern design and excellent functionality. Highly professional service.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
951857c5-2f03-4862-8e54-9da6858481c7	Alexis Brown	5	Exceptional web development service! Delivered a responsive website that perfectly matches our brand vision. Great technical expertise.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
360cc3d0-725b-4f35-8b5a-dbf724ced432	Cameron Wilson	5	Amazing web developer who exceeded expectations! Built a fast, secure website with excellent user experience and modern features.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:17:34.464479	2025-08-29 13:17:34.464479	{da10152b-fe62-4cc6-afd4-95af7607809f}
92dd5cf6-6b5c-4977-b8c1-04dc57706f3f	Marcus Taylor	5	Outstanding carpentry work! Excellent craftsmanship and attention to detail. Built custom furniture that exceeded our expectations.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
baa92dd6-1ca2-4679-8c30-c51e8765591c	Helen Roberts	5	Amazing carpenter who delivered exceptional results! Professional, skilled, and completed the project on time.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
a069f4f6-bd7b-402a-b390-3c0e9fbd070d	Paul Mitchell	5	Exceptional carpentry service! High-quality workmanship and great communication throughout the project.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
9c83248c-9fdd-4d89-86cc-deb40dda7d21	Marc Bélanger	5	Incredible carpenter with excellent skills! Built beautiful custom cabinets with perfect finishing touches.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
903e60bc-4dcb-45ab-b519-828ed243b988	Linda Thompson	5	Excellent carpentry work that transformed our space! Professional service with outstanding quality results.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
c2bb9de8-d84d-4429-85f8-f1bca61e4817	James Robertson	5	Outstanding carpenter who delivered exactly what we wanted! Skilled craftsmanship and reliable service.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
cb5bc5e4-8da7-4d1c-80ee-87bdb18df1c6	Suresh Nair	5	Amazing carpentry service with traditional and modern techniques! Excellent woodworking skills and professional approach.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
e2f3539b-e935-4d62-af31-1fa59b5dda8f	Priyanka Desai	5	Exceptional carpenter who created beautiful furniture for our home! High-quality work with great attention to detail.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
00ca2841-8fa8-4d91-9934-bee631a438c2	Ravi Krishnan	5	Outstanding carpentry experience! Professional service with excellent craftsmanship and timely completion.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
8235870e-b88e-4843-9f64-d847e5e76011	Andrew Wilson	5	Brilliant carpenter with exceptional skills! Built stunning bespoke furniture with perfect attention to detail.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
7ec22325-3e63-4594-bf09-fd023336c2d0	Sarah Edwards	5	Excellent carpentry service that exceeded expectations! Professional workmanship and reliable communication.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
7bd4d422-5772-4f50-a9ff-54df9cf9b82f	Matthew Clarke	5	Amazing carpenter who transformed our living space! High-quality work with excellent finishing and craftsmanship.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
f1ca8e7c-d007-4c7a-9a4d-cc92f7d773a1	Christopher Lee	5	Outstanding carpentry work! Professional service with exceptional attention to detail and quality craftsmanship.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
f47041d2-08d0-4124-b28a-e9772678aa57	Amanda Johnson	5	Exceptional carpenter who delivered beautiful custom work! Skilled craftsmanship and great project management.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
82bf7f69-3d2b-4c06-b217-39e7e01cd43e	Ryan Martinez	5	Amazing carpentry experience! Professional, reliable, and created exactly what we envisioned for our home.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:27:51.987356	2025-08-29 13:27:51.987356	{19e6d744-3c35-40db-b9d9-f6a69b1b64aa}
03bb4866-d154-4b67-baa1-fdbe782111d4	Kevin Parker	5	Outstanding handyman service! Fixed multiple issues around the house efficiently. Professional and reliable work.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
55800126-0724-4558-bc2e-b4f35ace45fe	Jenny Collins	5	Amazing handyman who tackled all our home repairs! Skilled, efficient, and reasonably priced service.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
232906d4-8ce2-4968-b0a4-04b5964c98ba	Tony Williams	5	Exceptional handyman experience! Professional service that solved all our maintenance problems quickly.	d267f173-2309-41f8-b1ce-e29a67df54d8	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
240548b7-ed8c-4193-b8cf-237cfe9c737b	Steve Tremblay	5	Incredible handyman service! Fixed everything from plumbing to electrical with professional expertise.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
37bf2f6d-1a76-434e-9cb0-ce6cb60abd9c	Michelle Roy	5	Excellent handyman who completed all repairs perfectly! Reliable, skilled, and great value for money.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
7aa5ba17-7d62-4667-b3a2-6ece6bd5a036	Daniel Côté	5	Outstanding handyman experience! Professional service with quick and effective solutions to all our problems.	97aa6714-f6db-437e-98d6-8f9b323475ef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
2ac03717-1f77-48da-8411-92d327a6c4ff	Ashok Yadav	5	Amazing handyman with versatile skills! Fixed electrical, plumbing, and carpentry issues with expertise.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
9d945e00-4b56-4011-abc2-82e6605d362a	Sunita Jain	5	Exceptional handyman service that solved all our home maintenance needs! Professional and affordable.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
7bd2df1e-293f-4dfa-9e6f-67555a622071	Ramesh Kumar	5	Outstanding handyman who handled multiple repairs efficiently! Skilled workmanship and honest pricing.	57bd6e1a-04c6-497e-8515-9c2e8445a585	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
28838fab-838f-447b-9385-3300ad6edb56	David Thompson	5	Brilliant handyman service! Fixed all our household issues with professional expertise and efficiency.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
840344a2-db5c-47d3-8e33-77b4804923f1	Carol Williams	5	Excellent handyman who solved everything from minor repairs to major fixes! Reliable and skilled service.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
789ecdec-8b01-4b7f-bc55-b3226613ac8c	Peter Jackson	5	Amazing handyman experience! Professional, punctual, and completed all repairs to a high standard.	d531e16b-17a8-4eb1-b835-291218c0b24a	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
ba152db0-01df-421b-be58-011068aaaf1e	Mike Anderson	5	Outstanding handyman service! Tackled multiple home projects with skill and professionalism. Highly recommended.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
42edfdf4-642e-483d-b87e-9e746ff5f31a	Jennifer Davis	5	Exceptional handyman who fixed everything efficiently! Professional service with fair pricing and quality work.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
1e64e70f-6d34-42d9-a225-440685194f31	Robert Wilson	5	Amazing handyman experience! Versatile skills and reliable service that solved all our household problems.	58867062-4f13-4dfa-828f-254560114cef	home	t	2025-08-29 13:28:13.949744	2025-08-29 13:28:13.949744	{1f358894-ac64-471b-ad42-b2e2a452a110}
\.


--
-- Data for Name: service_categories; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.service_categories (id, name, description, icon, slug, parent_id, level, sort_order, is_active, created_at, is_popular, feature_image_url, svg_icon) FROM stdin;
2c808e46-3824-458b-b6bd-e92fedb7cc6b	Design & Web	Professional design and web development services	\N	design-web	\N	0	1	t	2025-08-29 08:57:00.94448	f	\N	\N
355e8ecf-69a0-4217-a8f1-ae0998109822	3D Modeling and CAD Services	3D modeling and computer-aided design services	\N	3d-modeling-cad-services	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	1	t	2025-08-29 08:57:21.488382	f	\N	\N
f25ed1b0-38ea-433e-9a0b-22406f74bc7d	Advert Design	Professional advertisement design services	\N	advert-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	2	t	2025-08-29 08:57:21.488382	f	\N	\N
070b2561-6bc0-4402-bb06-99c7350fe31b	Animation	Animation and motion graphics services	\N	animation	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	3	t	2025-08-29 08:57:21.488382	f	\N	\N
b10ea4f9-f678-4ca9-9879-109fd8874afe	Binding	Document and book binding services	\N	binding	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	4	t	2025-08-29 08:57:21.488382	f	\N	\N
0f7207fb-e7c1-4434-a6bc-3fda3c4e5e22	Brand Design	Brand identity and logo design services	\N	brand-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	5	t	2025-08-29 08:57:21.488382	f	\N	\N
18001575-1d74-40e7-8e06-136e19bbbc41	Brochure Design	Professional brochure design services	\N	brochure-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	6	t	2025-08-29 08:57:21.488382	f	\N	\N
85aa0283-0ebb-4106-9c99-d92ffcd45540	Business Card Design	Custom business card design services	\N	business-card-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	7	t	2025-08-29 08:57:21.488382	f	\N	\N
66d3a543-828a-4533-9c79-d7116811ba74	E Commerce	E-commerce website development and design	\N	e-commerce	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	8	t	2025-08-29 08:57:21.488382	f	\N	\N
e6075ab3-4560-4907-9fd5-4cfaba68acc3	Email Template Design	Professional email template design services	\N	email-template-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	9	t	2025-08-29 08:57:21.488382	f	\N	\N
1fc85b0d-25f0-4ae6-93e2-73ace3a49749	Engineering and Technical Design	Engineering and technical design services	\N	engineering-technical-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	10	t	2025-08-29 08:57:21.488382	f	\N	\N
eb89f5a2-14c1-413c-a134-71810577a482	Engineering Design	Professional engineering design services	\N	engineering-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	11	t	2025-08-29 08:57:21.488382	f	\N	\N
83f83b73-7482-439f-bb58-7fac557b2a24	Flyer & Leaflet Design	Flyer and leaflet design services	\N	flyer-leaflet-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	12	t	2025-08-29 08:57:21.488382	f	\N	\N
1c99a4ed-5a6c-4710-bb78-029e5e377ab3	General Software Development	Custom software development services	\N	general-software-development	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	13	t	2025-08-29 08:57:21.488382	f	\N	\N
e5c41683-a829-41e2-8ebb-91528f5af165	Illustrators	Professional illustration services	\N	illustrators	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	15	t	2025-08-29 08:57:21.488382	f	\N	\N
b20dda17-fb26-4207-9c2c-520ecfed2df5	Mobile Software Development	Mobile app development services	\N	mobile-software-development	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	17	t	2025-08-29 08:57:21.488382	f	\N	\N
30bdd4ad-209b-44e5-b9ef-63483c03a1a4	Office Stationery	Custom office stationery design	\N	office-stationery	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	18	t	2025-08-29 08:57:21.488382	f	\N	\N
5f9c343a-b643-4b06-bf7f-69c7ad38c40f	Packaging Design	Professional packaging design services	\N	packaging-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	19	t	2025-08-29 08:57:21.488382	f	\N	\N
1ea5dffb-cc2a-409a-82c3-51e9250e94b0	Presentation Design	Professional presentation design services	\N	presentation-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	20	t	2025-08-29 08:57:21.488382	f	\N	\N
477829b7-3264-4516-83bb-63975f100caf	Print Design	Print design and layout services	\N	print-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	21	t	2025-08-29 08:57:21.488382	f	\N	\N
5a95d5ec-a00a-49c4-9ff5-8a30ccef8926	Technical Design	Technical design and documentation services	\N	technical-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	22	t	2025-08-29 08:57:21.488382	f	\N	\N
a69397cd-95a7-4205-b67a-dfc6ad39037c	UX & UI Design	User experience and interface design services	\N	ux-ui-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	23	t	2025-08-29 08:57:21.488382	f	\N	\N
559937a0-4297-4cfa-acae-62f267f3e24d	Web Design	Professional web design services	\N	web-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	24	t	2025-08-29 08:57:21.488382	f	\N	\N
ff6b7675-9d39-4655-963e-09c49938effb	Swimming Pools & Hot Tubs	Swimming pool and hot tub installation, maintenance, and repair services	\N	swimming-pools-hot-tubs	\N	0	2	t	2025-08-29 09:04:36.568864	f	\N	\N
297d2002-869f-4c7f-929e-c3690959f11c	Academic Lessons	Academic tutoring and educational support services	\N	academic-lessons	\N	0	3	t	2025-08-29 09:04:36.568864	f	\N	\N
1b8b9687-cc66-4f8a-8d04-f7543a458dfc	Music Services	Live music entertainment and performance services	\N	music-services	\N	0	4	t	2025-08-29 09:04:36.568864	f	\N	\N
26292b5c-3f77-4b1b-987c-146a6b920eb9	Locksmith, Security & Fire Safety	Security, locksmith, and fire safety services	\N	locksmith-security-fire-safety	\N	0	5	t	2025-08-29 09:04:36.568864	f	\N	\N
0fca8126-88ea-4747-b000-1c46c0e36956	Specialist Tradesmen	Specialized trades and construction services	\N	specialist-tradesmen	\N	0	6	t	2025-08-29 09:04:36.568864	f	\N	\N
451ab70e-5926-4d23-9d30-a2a4d6c345f8	Performance Arts Lessons	Music, dance, and performance instruction	\N	performance-arts-lessons	\N	0	7	t	2025-08-29 09:04:36.568864	f	\N	\N
33aac25c-ef08-47f0-9c64-866c4d75484b	General Accounting	Accounting and financial services	\N	general-accounting	\N	0	8	t	2025-08-29 09:04:36.568864	f	\N	\N
d87f2778-e916-4ca4-8072-8682450ba275	Occupational Lessons	Professional development and career training	\N	occupational-lessons	\N	0	9	t	2025-08-29 09:04:36.568864	f	\N	\N
925e67a5-bca0-4de6-80b3-972dc8813e38	Production	Photography, videography, and event production services	\N	production	\N	0	10	t	2025-08-29 09:04:36.568864	f	\N	\N
ea66ec2b-e49a-4735-9dbb-1328002135a4	Graphic Design	Professional graphic design services	\N	graphic-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	14	t	2025-08-29 08:57:21.488382	t	\N	\N
8f94421a-8e7d-4bbc-bc92-3435b9529147	Logo Design	Custom logo design services	\N	logo-design	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	16	t	2025-08-29 08:57:21.488382	t	\N	\N
da10152b-fe62-4cc6-afd4-95af7607809f	Web Development	Custom web development services	\N	web-development	2c808e46-3824-458b-b6bd-e92fedb7cc6b	1	25	t	2025-08-29 08:57:21.488382	t	\N	\N
688da3f0-14ef-48eb-85d4-bbb005999a4c	Above Ground Swimming Pool Installation	Installation of above ground swimming pools	\N	above-ground-swimming-pool-installation	ff6b7675-9d39-4655-963e-09c49938effb	1	1	t	2025-08-29 09:04:53.199807	f	\N	\N
129197d2-5c8f-4099-bd40-c888b357fd89	Hot Tub and Spa Cleaning	Professional hot tub and spa cleaning services	\N	hot-tub-spa-cleaning	ff6b7675-9d39-4655-963e-09c49938effb	1	2	t	2025-08-29 09:04:53.199807	f	\N	\N
502f1e03-dbc1-4ea7-817a-8198e974406b	Hot Tub and Spa Installation, Maintenance & Cleaning	Complete hot tub and spa services	\N	hot-tub-spa-installation-maintenance-cleaning	ff6b7675-9d39-4655-963e-09c49938effb	1	3	t	2025-08-29 09:04:53.199807	f	\N	\N
7c459d37-5415-46fe-9205-12692c52c3a7	Hot Tub and Spa Repair	Hot tub and spa repair services	\N	hot-tub-spa-repair	ff6b7675-9d39-4655-963e-09c49938effb	1	4	t	2025-08-29 09:04:53.199807	f	\N	\N
27bd16a9-b08f-40c3-9783-52e4b30dd133	Sauna Installation	Professional sauna installation services	\N	sauna-installation	ff6b7675-9d39-4655-963e-09c49938effb	1	5	t	2025-08-29 09:04:53.199807	f	\N	\N
da10d009-dd63-49dd-b6fb-1a3089e59e7e	Swimming Pool Installation	Complete swimming pool installation services	\N	swimming-pool-installation	ff6b7675-9d39-4655-963e-09c49938effb	1	6	t	2025-08-29 09:04:53.199807	f	\N	\N
1e969e1a-90c6-4616-815e-feb8216e4ae9	Swimming Pool Repair	Swimming pool repair and maintenance services	\N	swimming-pool-repair	ff6b7675-9d39-4655-963e-09c49938effb	1	7	t	2025-08-29 09:04:53.199807	f	\N	\N
9ee96f21-71d7-4363-9e65-bb6041a277c4	Academic Entrance Exams Tutoring	Tutoring for academic entrance examinations	\N	academic-entrance-exams-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	1	t	2025-08-29 09:05:02.02271	f	\N	\N
161cfec2-d723-4c44-8409-5f9fce3aeb00	Astronomy Tutoring	Astronomy tutoring and instruction	\N	astronomy-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	2	t	2025-08-29 09:05:02.02271	f	\N	\N
226241eb-35da-4567-a1b3-a6d3b4188ebc	Biology Tutoring	Biology tutoring and instruction	\N	biology-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	3	t	2025-08-29 09:05:02.02271	f	\N	\N
49be3ab4-0148-4881-a0af-6125e9928704	Calculus Tutoring	Calculus tutoring and instruction	\N	calculus-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	4	t	2025-08-29 09:05:02.02271	f	\N	\N
554b62be-a3f5-466e-8416-f3884f1f6a00	Chemistry Tutoring	Chemistry tutoring and instruction	\N	chemistry-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	5	t	2025-08-29 09:05:02.02271	f	\N	\N
7f87bdc0-0705-42a7-894b-9ec08e279b1a	Economics & Business Tutoring	Economics and business tutoring	\N	economics-business-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	6	t	2025-08-29 09:05:02.02271	f	\N	\N
3670cbdd-3082-48d3-8c0a-faf84fd610a2	Electrical Engineering Tutoring	Electrical engineering tutoring	\N	electrical-engineering-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	7	t	2025-08-29 09:05:02.02271	f	\N	\N
de946467-1a6e-4e2a-9e51-3c175f62d120	Engineering Tutoring	General engineering tutoring	\N	engineering-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	8	t	2025-08-29 09:05:02.02271	f	\N	\N
8b3c3c0f-7e62-4017-9cbf-72b37233a9eb	Environmental Science Tutoring	Environmental science tutoring	\N	environmental-science-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	9	t	2025-08-29 09:05:02.02271	f	\N	\N
e9a97581-c059-4a8f-bc78-be09e563d1eb	Geography Tutoring	Geography tutoring and instruction	\N	geography-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	10	t	2025-08-29 09:05:02.02271	f	\N	\N
7dd362b3-4fd0-433a-8376-5cb8fb937224	German Lessons For Adults	German language lessons for adults	\N	german-lessons-adults	297d2002-869f-4c7f-929e-c3690959f11c	1	11	t	2025-08-29 09:05:13.334425	f	\N	\N
8c75719e-41a8-4eb2-bd96-8de9a19a351e	GRE Tutoring	GRE test preparation tutoring	\N	gre-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	12	t	2025-08-29 09:05:13.334425	f	\N	\N
d76342ce-eedc-4620-9986-1ae2bace5b4c	High Valyrian Tutoring	High Valyrian language tutoring	\N	high-valyrian-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	13	t	2025-08-29 09:05:13.334425	f	\N	\N
9cff2356-a396-420c-9a40-5ba5b0f0b00c	History Tutoring	History tutoring and instruction	\N	history-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	14	t	2025-08-29 09:05:13.334425	f	\N	\N
515cd9d5-7cdc-48f7-91af-b00a25dd13b8	Jobs Entrance Exam Tutoring	Job entrance exam preparation	\N	jobs-entrance-exam-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	15	t	2025-08-29 09:05:13.334425	f	\N	\N
29f5435f-a87a-4e4c-a7b5-3b823d25ee10	Language Tutoring	General language tutoring services	\N	language-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	16	t	2025-08-29 09:05:13.334425	f	\N	\N
c6ccc650-fa45-4393-a3a3-120d3a5b3718	Law Tutoring	Law tutoring and instruction	\N	law-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	17	t	2025-08-29 09:05:13.334425	f	\N	\N
8406b812-6eb8-425a-810d-14530ab352ef	Maths Tutoring	Mathematics tutoring and instruction	\N	maths-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	18	t	2025-08-29 09:05:13.334425	f	\N	\N
e8a95ff1-72d2-4e80-b9c0-2b823e302500	MCAT Tutoring	MCAT test preparation tutoring	\N	mcat-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	19	t	2025-08-29 09:05:13.334425	f	\N	\N
b958ae35-0bd5-43ae-9f05-967286705d70	Mechanical Engineering Tutoring	Mechanical engineering tutoring	\N	mechanical-engineering-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	20	t	2025-08-29 09:05:13.334425	f	\N	\N
dc0be592-1c0d-4a88-bd5e-ac0c2e9cdf90	Philosophy Tutoring	Philosophy tutoring and instruction	\N	philosophy-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	21	t	2025-08-29 09:05:20.587816	f	\N	\N
64966d71-5f68-42f5-b09d-3db9818c1d7c	Physics Tutoring	Physics tutoring and instruction	\N	physics-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	22	t	2025-08-29 09:05:20.587816	f	\N	\N
f65021f3-7829-4a98-927c-4448ed501f2b	Poetry Lessons	Poetry writing and appreciation lessons	\N	poetry-lessons	297d2002-869f-4c7f-929e-c3690959f11c	1	23	t	2025-08-29 09:05:20.587816	f	\N	\N
2cb16eff-2b8b-4a3b-a1ff-eb8a59dc9f2a	Precalculus Tutoring	Precalculus tutoring and instruction	\N	precalculus-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	24	t	2025-08-29 09:05:20.587816	f	\N	\N
243a351f-0d81-46f8-b6c1-8a27011f74f8	Psychology Tutoring	Psychology tutoring and instruction	\N	psychology-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	25	t	2025-08-29 09:05:20.587816	f	\N	\N
5c49223c-7903-4d22-a949-5c8b347970db	Reading and Writing Tutoring	Reading and writing tutoring	\N	reading-writing-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	26	t	2025-08-29 09:05:20.587816	f	\N	\N
f7aaa2b2-f050-4b42-9bce-d242437c173e	SAT Tutoring	SAT test preparation tutoring	\N	sat-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	27	t	2025-08-29 09:05:20.587816	f	\N	\N
bdd2f1b5-34ab-4d2a-bef3-55700b6ac8c3	Science Tutoring	General science tutoring	\N	science-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	28	t	2025-08-29 09:05:20.587816	f	\N	\N
e0ea51c3-25f6-4ed3-a7d5-2817eab2f8cc	Social Science Tutoring	Social science tutoring	\N	social-science-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	29	t	2025-08-29 09:05:20.587816	f	\N	\N
81b95a75-d707-4974-9bb7-54fb56d6d072	Statistics Tutoring	Statistics tutoring and instruction	\N	statistics-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	30	t	2025-08-29 09:05:20.587816	f	\N	\N
0e226cbf-916e-4ed1-b361-d4c56833d0a4	Test of English as a Foreign Language TOEFL	TOEFL test preparation	\N	toefl-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	31	t	2025-08-29 09:05:20.587816	f	\N	\N
a26a310b-63b7-410e-900d-c1482fcf0070	Trigonometry Tutoring	Trigonometry tutoring and instruction	\N	trigonometry-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	32	t	2025-08-29 09:05:20.587816	f	\N	\N
763ab102-ea0b-46e8-8869-f1c232a0ad59	Tutoring	General tutoring services	\N	tutoring-general	297d2002-869f-4c7f-929e-c3690959f11c	1	33	t	2025-08-29 09:05:20.587816	f	\N	\N
ad5c941d-46fe-4f40-9a9a-a020a56bff12	Veterinary Science Tutoring	Veterinary science tutoring	\N	veterinary-science-tutoring	297d2002-869f-4c7f-929e-c3690959f11c	1	34	t	2025-08-29 09:05:20.587816	f	\N	\N
90122165-8f80-4538-a09b-78e0b916b04c	Acapella Group Entertainment	Acapella group entertainment services	\N	acapella-group-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	1	t	2025-08-29 09:05:37.443986	f	\N	\N
8fc6fb11-c80c-40a9-9fb8-20b23eb97266	Bagpipers	Bagpiper entertainment services	\N	bagpipers	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	2	t	2025-08-29 09:05:37.443986	f	\N	\N
eca344b2-a499-4987-9676-c225641c268a	Band Entertainment	Live band entertainment services	\N	band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	3	t	2025-08-29 09:05:37.443986	f	\N	\N
2297d0bc-7fd3-4a6a-aa3d-3ac8cfbc4318	Big Band and Swing Band Entertainment	Big band and swing band entertainment	\N	big-band-swing-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	4	t	2025-08-29 09:05:37.443986	f	\N	\N
07f80ee7-811f-430c-8417-f27120910c3c	Blues Band Entertainment	Blues band entertainment services	\N	blues-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	5	t	2025-08-29 09:05:37.443986	f	\N	\N
61bcb5dd-d958-4a63-9a6c-f201851e49d3	Brass Band Entertainment	Brass band entertainment services	\N	brass-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	6	t	2025-08-29 09:05:37.443986	f	\N	\N
5a7d1326-ae0e-46c6-8a87-2ebb9be2ab5b	Christian Music Band Entertainment	Christian music band entertainment	\N	christian-music-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	7	t	2025-08-29 09:05:37.443986	f	\N	\N
8c23419d-f168-4c38-afbf-fe02d2c6fae1	Composers	Music composition services	\N	composers	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	8	t	2025-08-29 09:05:37.443986	f	\N	\N
e29efea3-cca1-4573-8fb2-3cf11cd2356c	Country Band Entertainment	Country band entertainment services	\N	country-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	9	t	2025-08-29 09:05:37.443986	f	\N	\N
38dea2d5-282a-4e98-90f2-7adc36b171ab	DJ	DJ and music mixing services	\N	dj-services	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	10	t	2025-08-29 09:05:37.443986	f	\N	\N
94012d42-4d69-4f15-923a-aad839b1f714	Hip Hop Performers	Hip hop performance services	\N	hip-hop-performers	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	11	t	2025-08-29 09:05:49.122417	f	\N	\N
74e0d462-f345-4335-bb8e-04b3bd7864bc	Jazz Band Entertainment	Jazz band entertainment services	\N	jazz-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	12	t	2025-08-29 09:05:49.122417	f	\N	\N
0d089fc0-8f92-463c-a0b3-052b7c8976fc	Karaoke	Karaoke entertainment services	\N	karaoke-services	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	13	t	2025-08-29 09:05:49.122417	f	\N	\N
3b4edfca-6ad8-403a-946e-ef8b618ac03c	Latin Band Entertainment	Latin band entertainment services	\N	latin-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	14	t	2025-08-29 09:05:49.122417	f	\N	\N
bcb7fd1b-0151-405c-8b56-31b895e36d63	Mariachi Band Entertainment	Mariachi band entertainment services	\N	mariachi-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	15	t	2025-08-29 09:05:49.122417	f	\N	\N
04ef7faa-91fc-49fd-8322-b7b8d5dd5fde	Music Duo Entertainment	Music duo entertainment services	\N	music-duo-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	16	t	2025-08-29 09:05:49.122417	f	\N	\N
82d3cfe2-21cd-4023-aef2-5cdb6d1210ba	Party Music Consultants	Party music consultation services	\N	party-music-consultants	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	17	t	2025-08-29 09:05:49.122417	f	\N	\N
87fc8b07-4fc9-41e6-84df-d118663ebaba	Pop Band Entertainment	Pop band entertainment services	\N	pop-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	18	t	2025-08-29 09:05:49.122417	f	\N	\N
b2bac3f4-4af9-47d9-af5e-7f7f09d33f5f	Quintet Entertainment	Quintet entertainment services	\N	quintet-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	19	t	2025-08-29 09:05:49.122417	f	\N	\N
4d70ea7d-aaa3-4c1b-8d3e-45d9b6ada270	R and B Entertainment	R&B entertainment services	\N	r-and-b-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	20	t	2025-08-29 09:05:49.122417	f	\N	\N
8bc2acaa-8edb-4c7f-af40-f756ac5634ef	Reggae Band Entertainment	Reggae band entertainment services	\N	reggae-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	21	t	2025-08-29 09:05:49.122417	f	\N	\N
d1b9cc62-e992-49c8-a1db-92f328f4a69b	Rock Band Entertainment	Rock band entertainment services	\N	rock-band-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	22	t	2025-08-29 09:05:49.122417	f	\N	\N
b953de0f-ccc6-4fa4-b00c-21265d8f970b	Solo Musician Entertainment	Solo musician entertainment services	\N	solo-musician-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	23	t	2025-08-29 09:05:49.122417	f	\N	\N
9438cac7-c725-4f30-a64e-413949f4d2c6	String Quartet Entertainment	String quartet entertainment services	\N	string-quartet-entertainment	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	24	t	2025-08-29 09:05:49.122417	f	\N	\N
057640e1-6d16-466e-b9b9-0e48f8996c64	Wedding Music Bands	Wedding music band services	\N	wedding-music-bands	1b8b9687-cc66-4f8a-8d04-f7543a458dfc	1	25	t	2025-08-29 09:05:49.122417	f	\N	\N
13305d3c-c1d8-4ee4-8b9c-115d5d753c94	Access Control & Door Entry	Access control and door entry systems	\N	access-control-door-entry	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	1	t	2025-08-29 09:06:04.441522	f	\N	\N
6fa54a0e-82b6-4d16-b06b-8e4861a4d11b	Automated Gates & Bollards	Automated gate and bollard installation	\N	automated-gates-bollards	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	2	t	2025-08-29 09:06:04.441522	f	\N	\N
441d001e-b3be-4794-aa41-3a1253fb5995	Burglar, Security & Intruder Alarm Installation	Security and intruder alarm systems	\N	burglar-security-intruder-alarm-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	3	t	2025-08-29 09:06:04.441522	f	\N	\N
0127f0c5-99bf-49ad-9af4-2a8522a66e0f	CCTV Installation	CCTV security camera installation	\N	cctv-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	4	t	2025-08-29 09:06:04.441522	f	\N	\N
5bc57bcd-caa5-4b1b-bd0f-b906b70ddf78	Fire Alarm System Installation	Fire alarm system installation services	\N	fire-alarm-system-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	5	t	2025-08-29 09:06:04.441522	f	\N	\N
eb4caf3f-8223-4479-abc1-f7a043978b7e	Fire Safety Management	Fire safety management and consulting	\N	fire-safety-management	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	6	t	2025-08-29 09:06:04.441522	f	\N	\N
7347249d-5843-4b2c-aa71-86945e3faaee	Fire Sprinkler System Installation	Fire sprinkler system installation	\N	fire-sprinkler-system-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	7	t	2025-08-29 09:06:04.441522	f	\N	\N
c5df3d72-9400-4b17-8116-349e0cdb21ad	Home & Safety Compliance Solutions	Home safety compliance consulting	\N	home-safety-compliance-solutions	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	8	t	2025-08-29 09:06:04.441522	f	\N	\N
46782d25-51d2-41aa-8f05-f8e32802bb57	Locksmith	Professional locksmith services	\N	locksmith-services	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	9	t	2025-08-29 09:06:04.441522	f	\N	\N
831247be-b648-43ee-8319-0ef7ffc78f1c	Psychotherapy	\N	\N	psychotherapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:46.136719	f	\N	\N
c0465cbd-5984-48e9-8180-fe191c18f4a7	Security Fence Installation	Security fence installation services	\N	security-fence-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	10	t	2025-08-29 09:06:04.441522	f	\N	\N
e0e1d420-c4a5-4b89-b29e-1c97f929a417	Security Gate & Barrier Installation	Security gate and barrier installation	\N	security-gate-barrier-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	11	t	2025-08-29 09:06:04.441522	f	\N	\N
4937657b-a643-4c59-91ef-b79d5729c39c	Security Shutter Installation	Security shutter installation services	\N	security-shutter-installation	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	12	t	2025-08-29 09:06:04.441522	f	\N	\N
7d7e7416-6705-4743-8565-da5b28cf2a3f	Security Shutter Maintenance	Security shutter maintenance services	\N	security-shutter-maintenance	26292b5c-3f77-4b1b-987c-146a6b920eb9	1	13	t	2025-08-29 09:06:04.441522	f	\N	\N
5163bad9-5a36-498f-9503-cda6e882ad0f	Access Ramps / Adaptation	Access ramp and adaptation services	\N	access-ramps-adaptation	0fca8126-88ea-4747-b000-1c46c0e36956	1	1	t	2025-08-29 09:06:12.576538	f	\N	\N
333b8c3d-83b3-44e7-b99d-fd3d0e18f03c	Asbestos Removal	Professional asbestos removal services	\N	asbestos-removal	0fca8126-88ea-4747-b000-1c46c0e36956	1	2	t	2025-08-29 09:06:12.576538	f	\N	\N
a75f6144-a0e2-43d4-8044-94f03b4d1e10	Bed Bug Extermination	Bed bug extermination services	\N	bed-bug-extermination	0fca8126-88ea-4747-b000-1c46c0e36956	1	3	t	2025-08-29 09:06:12.576538	f	\N	\N
96e1913b-755f-4dd4-865a-850f19647f2e	Blacksmithing	Professional blacksmithing services	\N	blacksmithing	0fca8126-88ea-4747-b000-1c46c0e36956	1	4	t	2025-08-29 09:06:12.576538	f	\N	\N
2d6e9c0a-5eab-4af2-8fc6-d0bf6b57927a	Brick & Stone Cleaning	Brick and stone cleaning services	\N	brick-stone-cleaning	0fca8126-88ea-4747-b000-1c46c0e36956	1	5	t	2025-08-29 09:06:12.576538	f	\N	\N
e4c2af74-e0ac-4195-b081-1bf96ac7e8ea	Chimney Cleaning	Professional chimney cleaning services	\N	chimney-cleaning	0fca8126-88ea-4747-b000-1c46c0e36956	1	6	t	2025-08-29 09:06:12.576538	f	\N	\N
d8de5358-7c74-4678-9e3a-016f8268e7d6	Damp Proofing	Damp proofing and moisture control	\N	damp-proofing	0fca8126-88ea-4747-b000-1c46c0e36956	1	7	t	2025-08-29 09:06:12.576538	f	\N	\N
85298e6f-6784-4851-8450-a5de9a77f767	Decorative Glazing & Stained Glass	Decorative glazing and stained glass work	\N	decorative-glazing-stained-glass	0fca8126-88ea-4747-b000-1c46c0e36956	1	8	t	2025-08-29 09:06:12.576538	f	\N	\N
b1ebc1c2-e1f8-4c7f-b6c9-41bda70c76f2	Demolition Services	Professional demolition services	\N	demolition-services	0fca8126-88ea-4747-b000-1c46c0e36956	1	9	t	2025-08-29 09:06:12.576538	f	\N	\N
201588af-a757-4874-921e-c415e270bf70	Disability & Accessibility Home Installation	Disability and accessibility home modifications	\N	disability-accessibility-home-installation	0fca8126-88ea-4747-b000-1c46c0e36956	1	10	t	2025-08-29 09:06:12.576538	f	\N	\N
9577e363-2109-4069-8f69-98ac1f5b4156	Disability & Accessibility Planning	Disability and accessibility planning services	\N	disability-accessibility-planning	0fca8126-88ea-4747-b000-1c46c0e36956	1	11	t	2025-08-29 09:06:26.855418	f	\N	\N
2cf62965-dc29-4e6f-b2f5-324b20d835e6	Drain & Sewer Clearing	Drain and sewer clearing services	\N	drain-sewer-clearing	0fca8126-88ea-4747-b000-1c46c0e36956	1	12	t	2025-08-29 09:06:26.855418	f	\N	\N
c4b7b2e7-014b-4cac-8bd1-305a7c9f4298	Draught Proofing & Window Insulation	Draught proofing and window insulation	\N	draught-proofing-window-insulation	0fca8126-88ea-4747-b000-1c46c0e36956	1	13	t	2025-08-29 09:06:26.855418	f	\N	\N
153742d0-0b21-4ca6-b8d5-b6445e635b2f	Dry Stone Wall Construction	Dry stone wall construction services	\N	dry-stone-wall-construction	0fca8126-88ea-4747-b000-1c46c0e36956	1	14	t	2025-08-29 09:06:26.855418	f	\N	\N
9bb10f13-716c-49cc-887e-6f664ddc50f6	Fine Woodworking	Fine woodworking and craftsmanship	\N	fine-woodworking	0fca8126-88ea-4747-b000-1c46c0e36956	1	15	t	2025-08-29 09:06:26.855418	f	\N	\N
9caef774-2b90-449a-a37f-b02260ce9e46	Furniture Restoration	Antique and furniture restoration services	\N	furniture-restoration	0fca8126-88ea-4747-b000-1c46c0e36956	1	16	t	2025-08-29 09:06:26.855418	f	\N	\N
319dd2ba-7cb9-41da-b725-34f128c2f8a5	Mould Inspection & Remediation	Mould inspection and remediation services	\N	mould-inspection-remediation	0fca8126-88ea-4747-b000-1c46c0e36956	1	17	t	2025-08-29 09:06:26.855418	f	\N	\N
0ad2f641-8004-4daa-832a-7a3247f50858	Mural Painting	Custom mural painting services	\N	mural-painting	0fca8126-88ea-4747-b000-1c46c0e36956	1	18	t	2025-08-29 09:06:26.855418	f	\N	\N
f6520091-40ca-4d2a-aee7-86a7f59f8527	Oven Cleaning	Professional oven cleaning services	\N	oven-cleaning	0fca8126-88ea-4747-b000-1c46c0e36956	1	19	t	2025-08-29 09:06:26.855418	f	\N	\N
0f9ef8d2-adb3-42ff-a239-a1e0fdf5c082	Period Restorations	Historic period restoration services	\N	period-restorations	0fca8126-88ea-4747-b000-1c46c0e36956	1	20	t	2025-08-29 09:06:26.855418	f	\N	\N
a9e8ac66-d5ae-4576-8293-7521fb6be4de	Planning Consultancy	Planning permission consultancy services	\N	planning-consultancy	0fca8126-88ea-4747-b000-1c46c0e36956	1	21	t	2025-08-29 09:06:37.127503	f	\N	\N
ff227294-9501-4195-ab6b-fcac1f0df00d	Sash Window Installation	Sash window installation services	\N	sash-window-installation	0fca8126-88ea-4747-b000-1c46c0e36956	1	22	t	2025-08-29 09:06:37.127503	f	\N	\N
69fe0c62-0977-44a9-8748-ec9ae1e6a4c5	Sash Window Maintenance	Sash window maintenance and repair	\N	sash-window-maintenance	0fca8126-88ea-4747-b000-1c46c0e36956	1	23	t	2025-08-29 09:06:37.127503	f	\N	\N
51a856d7-8147-411f-8b90-24dd36607f67	Sawmilling	Professional sawmilling services	\N	sawmilling	0fca8126-88ea-4747-b000-1c46c0e36956	1	24	t	2025-08-29 09:06:37.127503	f	\N	\N
a28d7d4a-587b-4d63-9037-4b9e00ff057b	Seismic Retrofitting	Seismic retrofitting and earthquake safety	\N	seismic-retrofitting	0fca8126-88ea-4747-b000-1c46c0e36956	1	25	t	2025-08-29 09:06:37.127503	f	\N	\N
ff44652a-0381-42aa-a2d0-9b82aa572002	Skip Hire	Skip hire and waste removal services	\N	skip-hire	0fca8126-88ea-4747-b000-1c46c0e36956	1	26	t	2025-08-29 09:06:37.127503	f	\N	\N
a9f7b3a6-1abf-4670-bded-dae58351d933	Soundproofing	Soundproofing installation services	\N	soundproofing	0fca8126-88ea-4747-b000-1c46c0e36956	1	27	t	2025-08-29 09:06:37.127503	f	\N	\N
c3ff1b58-f50c-4052-86e2-ce8bc752b893	Specialist Masonry Construction Services	Specialist masonry construction	\N	specialist-masonry-construction-services	0fca8126-88ea-4747-b000-1c46c0e36956	1	28	t	2025-08-29 09:06:37.127503	f	\N	\N
78cbb985-90b9-422c-b4da-022194697652	Specialist Masonry Repair and Maintenance	Specialist masonry repair services	\N	specialist-masonry-repair-maintenance	0fca8126-88ea-4747-b000-1c46c0e36956	1	29	t	2025-08-29 09:06:37.127503	f	\N	\N
11a2c127-7011-47c0-9370-119760279f60	Sports Surface Installation	Sports surface installation services	\N	sports-surface-installation	0fca8126-88ea-4747-b000-1c46c0e36956	1	30	t	2025-08-29 09:06:37.127503	f	\N	\N
1df94139-bd09-49f2-b039-6eeecde4c5e0	Sports Surface Maintenance	Sports surface maintenance services	\N	sports-surface-maintenance	0fca8126-88ea-4747-b000-1c46c0e36956	1	31	t	2025-08-29 09:06:37.127503	f	\N	\N
e4eb05ad-b67a-46af-9583-cc385827dd01	Thatched Roof Installation	Traditional thatched roof installation	\N	thatched-roof-installation	0fca8126-88ea-4747-b000-1c46c0e36956	1	32	t	2025-08-29 09:06:37.127503	f	\N	\N
224ac730-44d8-49b8-9f3c-1510c70a00c8	Timber Preservation, Woodworm & Rot	Timber preservation and pest treatment	\N	timber-preservation-woodworm-rot	0fca8126-88ea-4747-b000-1c46c0e36956	1	33	t	2025-08-29 09:06:37.127503	f	\N	\N
ecc6a7c8-dfd9-4392-927e-4a799854b81e	Waste Management	Professional waste management services	\N	waste-management	0fca8126-88ea-4747-b000-1c46c0e36956	1	34	t	2025-08-29 09:06:37.127503	f	\N	\N
0358b068-351a-42c4-8ccd-4611541a80f0	Water Damage Cleanup and Restoration	Water damage cleanup and restoration	\N	water-damage-cleanup-restoration	0fca8126-88ea-4747-b000-1c46c0e36956	1	35	t	2025-08-29 09:06:37.127503	f	\N	\N
a8b2b081-3f05-4267-ad22-eae32ff9f9d5	Accordion Lessons	Accordion music lessons	\N	accordion-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	1	t	2025-08-29 09:07:02.558862	f	\N	\N
299af5c8-d066-483a-8bd6-06aee96e1f3e	Acting Classes	Acting and drama classes	\N	acting-classes	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	2	t	2025-08-29 09:07:02.558862	f	\N	\N
79a1a963-184f-4521-83d5-4f46eef4920f	Bagpipe Lessons	Bagpipe music lessons	\N	bagpipe-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	3	t	2025-08-29 09:07:02.558862	f	\N	\N
060cba42-ec5b-46c5-9dd5-52a17fb216f5	Ballroom Dance Classes	Ballroom dance instruction	\N	ballroom-dance-classes	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	4	t	2025-08-29 09:07:02.558862	f	\N	\N
2eed279f-7c9f-4559-87a5-11aa99cf9a0f	Banjo Lessons	Banjo music lessons	\N	banjo-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	5	t	2025-08-29 09:07:02.558862	f	\N	\N
a463b142-7c57-45e4-8271-14227412bbf7	Bass Guitar Lessons	Bass guitar music lessons	\N	bass-guitar-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	6	t	2025-08-29 09:07:02.558862	f	\N	\N
f60e6203-47e9-452a-acd3-46992c3ecda6	Bassoon Lessons	Bassoon music lessons	\N	bassoon-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	7	t	2025-08-29 09:07:02.558862	f	\N	\N
c82a9bc1-6079-4683-86ec-eef672aef973	Belly Dance Lessons	Belly dance instruction	\N	belly-dance-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	8	t	2025-08-29 09:07:02.558862	f	\N	\N
41992a00-132e-4126-815c-196f4a46456b	Cello Lessons	Cello music lessons	\N	cello-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	9	t	2025-08-29 09:07:02.558862	f	\N	\N
e59bb9da-9276-47f7-bf63-7f611dd423e6	Circus Arts Lessons	Circus arts and acrobatics lessons	\N	circus-arts-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	10	t	2025-08-29 09:07:02.558862	f	\N	\N
b614034d-d445-409b-aa56-d43737cef926	Clarinet Lessons	Clarinet music lessons	\N	clarinet-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	11	t	2025-08-29 09:07:12.360352	f	\N	\N
4ea45f39-08bf-4d2e-89f1-8b58df26c256	Comedy Lessons	Comedy and stand-up instruction	\N	comedy-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	12	t	2025-08-29 09:07:12.360352	f	\N	\N
649bba26-fe52-43a0-a39f-3e857510c697	Dance Choreography Lessons	Dance choreography instruction	\N	dance-choreography-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	13	t	2025-08-29 09:07:12.360352	f	\N	\N
8ef67fee-8c6a-451f-97c6-1b182b72406d	Dance Lessons	General dance instruction	\N	dance-lessons-general	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	14	t	2025-08-29 09:07:12.360352	f	\N	\N
c20b01b2-a9da-4644-aca0-85aeb6fc6753	Double Bass Lessons	Double bass music lessons	\N	double-bass-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	15	t	2025-08-29 09:07:12.360352	f	\N	\N
d4b57bd9-c1d3-47db-b103-6169b9d1a167	Drum Lessons	Drum and percussion lessons	\N	drum-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	16	t	2025-08-29 09:07:12.360352	f	\N	\N
915c28cb-4594-4759-ab4d-8f3318ffa348	Fiddle Lessons	Fiddle music lessons	\N	fiddle-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	17	t	2025-08-29 09:07:12.360352	f	\N	\N
556e7d78-1b7f-4eb6-b0a0-12e576497da5	Flute Lessons	Flute music lessons	\N	flute-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	18	t	2025-08-29 09:07:12.360352	f	\N	\N
6d9f685a-45ad-4481-9121-7537b3637770	French Horn Lessons	French horn music lessons	\N	french-horn-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	19	t	2025-08-29 09:07:12.360352	f	\N	\N
cbe6387f-1449-4145-a3e6-eeb4cd44f06a	Guitar Lessons	Guitar music lessons	\N	guitar-lessons-general	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	20	t	2025-08-29 09:07:12.360352	f	\N	\N
b93e48db-455b-4e45-af86-103f8f88235c	Harmonica Lessons	Harmonica music lessons	\N	harmonica-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	21	t	2025-08-29 09:07:12.360352	f	\N	\N
e04007d8-5c69-418a-a9f8-5c9620bd2456	Harp Lessons	Harp music lessons	\N	harp-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	22	t	2025-08-29 09:07:12.360352	f	\N	\N
f180840f-5b51-428a-817a-d3f01cbad88f	Hip Hop Dance Classes	Hip hop dance instruction	\N	hip-hop-dance-classes	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	23	t	2025-08-29 09:07:12.360352	f	\N	\N
84049acb-99ee-48f8-9b9e-0fe8a465200c	Keyboard Lessons	Keyboard and piano lessons	\N	keyboard-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	24	t	2025-08-29 09:07:12.360352	f	\N	\N
bb784afc-da78-4e4f-9862-0793cbf617d3	Mandolin Lessons	Mandolin music lessons	\N	mandolin-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	25	t	2025-08-29 09:07:12.360352	f	\N	\N
2c43f65f-2cc1-4636-85f2-5c10e8b94c3c	Music Composition Lessons	Music composition instruction	\N	music-composition-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	26	t	2025-08-29 09:07:53.149555	f	\N	\N
4bd13e1d-3f1b-4aaa-bff1-e7f633fa9607	Music Lessons	General music instruction	\N	music-lessons-general	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	27	t	2025-08-29 09:07:53.149555	f	\N	\N
c77ef7d8-f001-4041-a24d-215bd6ee67b0	Music Theory Lessons	Music theory instruction	\N	music-theory-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	28	t	2025-08-29 09:07:53.149555	f	\N	\N
65e4b0e8-4d45-4d3f-b767-88e870e42625	Oboe Lessons	Oboe music lessons	\N	oboe-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	29	t	2025-08-29 09:07:53.149555	f	\N	\N
ecbbcb6a-9081-40ab-b606-ee7d1a95f933	Piano Lessons	Piano music lessons	\N	piano-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	30	t	2025-08-29 09:07:53.149555	f	\N	\N
7fd8fa92-462a-49d5-9185-8e0d5d88bad6	Pole Dancing Classes	Pole dancing fitness classes	\N	pole-dancing-classes	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	31	t	2025-08-29 09:07:53.149555	f	\N	\N
d69f827e-9c40-4c09-9ccb-60c5bef389b9	Rap Music Lessons	Rap and hip hop music lessons	\N	rap-music-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	32	t	2025-08-29 09:07:53.149555	f	\N	\N
a11b7937-627c-42b0-982b-89ba5ff99dec	Salsa Dance Lessons	Salsa dance instruction	\N	salsa-dance-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	33	t	2025-08-29 09:07:53.149555	f	\N	\N
790ca475-112a-4f1a-b005-29d9e5352a66	Saxophone Lessons	Saxophone music lessons	\N	saxophone-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	34	t	2025-08-29 09:07:53.149555	f	\N	\N
273053d1-46e3-49a7-8fa2-9f1819103d30	Singing Lessons	Vocal and singing instruction	\N	singing-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	35	t	2025-08-29 09:07:53.149555	f	\N	\N
a1197d81-1ada-49d1-b905-9f6a8919ffea	Tango Dance Lessons	Tango dance instruction	\N	tango-dance-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	36	t	2025-08-29 09:07:53.149555	f	\N	\N
561718c4-36b8-43a2-8f7f-c5784d18c415	Tap Dance Lessons	Tap dance instruction	\N	tap-dance-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	37	t	2025-08-29 09:07:53.149555	f	\N	\N
a6665060-a784-45b4-8484-153fe3ce8ad9	Trombone Lessons	Trombone music lessons	\N	trombone-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	38	t	2025-08-29 09:07:53.149555	f	\N	\N
b8d3b9d9-70b4-4d0c-b4bf-4fe2005eae96	Trumpet Lessons	Trumpet music lessons	\N	trumpet-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	39	t	2025-08-29 09:07:53.149555	f	\N	\N
ea86148c-de8d-4edf-95fe-9a884f715421	Qigong Lessons	\N	\N	qigong-lessons	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:47.137563	f	\N	\N
ca0064cc-473c-4e68-a597-3f8494a28042	Ukulele Lessons	Ukulele music lessons	\N	ukulele-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	40	t	2025-08-29 09:07:53.149555	f	\N	\N
a4a9fd48-7f41-4f5a-9eca-4beed4a52f78	Viola Lessons	Viola music lessons	\N	viola-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	41	t	2025-08-29 09:07:53.149555	f	\N	\N
201ae5f2-b224-454e-9ad4-a51f917ab716	Violin Lessons	Violin music lessons	\N	violin-lessons	451ab70e-5926-4d23-9d30-a2a4d6c345f8	1	42	t	2025-08-29 09:07:53.149555	f	\N	\N
a6ad7a69-e090-4a95-ae46-2c3e828e47f7	Accounting	General accounting services	\N	accounting-general	33aac25c-ef08-47f0-9c64-866c4d75484b	1	1	t	2025-08-29 09:07:59.897129	f	\N	\N
ec02e13d-45b9-49cd-a554-f21712e0597a	Accounting Software	Accounting software setup and training	\N	accounting-software	33aac25c-ef08-47f0-9c64-866c4d75484b	1	2	t	2025-08-29 09:07:59.897129	f	\N	\N
25c1aba9-f245-4e1b-b855-f8a8dc632301	Bookkeeping Services	Professional bookkeeping services	\N	bookkeeping-services	33aac25c-ef08-47f0-9c64-866c4d75484b	1	3	t	2025-08-29 09:07:59.897129	f	\N	\N
2488ca9a-5b5e-4a75-83bf-1b1776103890	Business Accounting Services	Business accounting and financial services	\N	business-accounting-services	33aac25c-ef08-47f0-9c64-866c4d75484b	1	4	t	2025-08-29 09:07:59.897129	f	\N	\N
0ad27c1e-aeaa-425d-9286-15e81b4f14b6	Card Processing	Credit card processing services	\N	card-processing	33aac25c-ef08-47f0-9c64-866c4d75484b	1	5	t	2025-08-29 09:07:59.897129	f	\N	\N
f7422d61-3fde-497e-a0eb-9fc14a1bc507	EPOS	Electronic point of sale systems	\N	epos-systems	33aac25c-ef08-47f0-9c64-866c4d75484b	1	6	t	2025-08-29 09:07:59.897129	f	\N	\N
f194ebaa-5a0c-4391-a2c1-e1828072d8d9	Invoice Finance	Invoice financing and factoring	\N	invoice-finance	33aac25c-ef08-47f0-9c64-866c4d75484b	1	7	t	2025-08-29 09:07:59.897129	f	\N	\N
0c12eb64-5613-4841-a6bd-5303b9442129	Small Business Loans	Small business lending services	\N	small-business-loans	33aac25c-ef08-47f0-9c64-866c4d75484b	1	8	t	2025-08-29 09:07:59.897129	f	\N	\N
0adb3f7f-d8ab-429f-96cc-cc7bb3e1a064	Accounting Training	Professional accounting training	\N	accounting-training	d87f2778-e916-4ca4-8072-8682450ba275	1	1	t	2025-08-29 09:08:14.534452	f	\N	\N
9024fd34-5249-418f-b2ba-60647296ec2e	Adult Basic Education Tutoring	Adult basic education instruction	\N	adult-basic-education-tutoring	d87f2778-e916-4ca4-8072-8682450ba275	1	2	t	2025-08-29 09:08:14.534452	f	\N	\N
d94b55a1-0cc5-42ab-8648-253b9fb941c4	AI & Machine Learning Training	AI and machine learning training	\N	ai-machine-learning-training	d87f2778-e916-4ca4-8072-8682450ba275	1	3	t	2025-08-29 09:08:14.534452	f	\N	\N
49d56542-3226-4704-b889-363890641bba	Bartending Training	Professional bartending training	\N	bartending-training	d87f2778-e916-4ca4-8072-8682450ba275	1	4	t	2025-08-29 09:08:14.534452	f	\N	\N
452c4317-a64e-471d-ae99-e85916b6cdaa	Business & Career Coaching	Business and career coaching services	\N	business-career-coaching	d87f2778-e916-4ca4-8072-8682450ba275	1	5	t	2025-08-29 09:08:14.534452	f	\N	\N
f63994d2-648a-43c5-b2fd-eacbfc9f1c5e	Business Finance Training	Business finance training	\N	business-finance-training	d87f2778-e916-4ca4-8072-8682450ba275	1	6	t	2025-08-29 09:08:14.534452	f	\N	\N
86a8df91-5528-421f-9007-e95b26a2a842	Computer Lessons	Computer skills training	\N	computer-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	7	t	2025-08-29 09:08:14.534452	f	\N	\N
d8e04c0e-fc5c-4f24-a91a-d427ed56a8d0	Construction Safety Training	Construction safety training	\N	construction-safety-training	d87f2778-e916-4ca4-8072-8682450ba275	1	8	t	2025-08-29 09:08:14.534452	f	\N	\N
50b2d9b9-db32-4f05-982e-5006ef74c2d4	Cosmetology Training	Professional cosmetology training	\N	cosmetology-training	d87f2778-e916-4ca4-8072-8682450ba275	1	9	t	2025-08-29 09:08:14.534452	f	\N	\N
ebe9c9e1-0767-43b4-ba8a-b913be1aebf3	Flight Training	Aviation and flight training	\N	flight-training	d87f2778-e916-4ca4-8072-8682450ba275	1	10	t	2025-08-29 09:08:14.534452	f	\N	\N
13582423-82bb-4d5a-a2a7-ceaefc31fb24	Leadership Development Training	Leadership development programs	\N	leadership-development-training	d87f2778-e916-4ca4-8072-8682450ba275	1	11	t	2025-08-29 09:08:14.534452	f	\N	\N
e9c1a891-6878-419c-b7aa-66a294c4d170	Legal Training	Legal profession training	\N	legal-training	d87f2778-e916-4ca4-8072-8682450ba275	1	12	t	2025-08-29 09:08:14.534452	f	\N	\N
f66c72f5-45a3-470e-ac03-3f64ab5add3f	Makeup Artistry Lessons	Makeup artistry training	\N	makeup-artistry-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	13	t	2025-08-29 09:08:14.534452	f	\N	\N
8d701cc1-3cd8-4e37-993c-939cc81de9e2	Marketing Training	Professional marketing training	\N	marketing-training	d87f2778-e916-4ca4-8072-8682450ba275	1	14	t	2025-08-29 09:08:14.534452	f	\N	\N
5d02ff84-cc08-4b3d-bf92-6801c9987468	Medical Coding Training	Medical coding certification training	\N	medical-coding-training	d87f2778-e916-4ca4-8072-8682450ba275	1	15	t	2025-08-29 09:08:14.534452	f	\N	\N
ab19e7c0-24af-4149-aa9c-6918a34eae28	Modeling Lessons	Professional modeling training	\N	modeling-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	16	t	2025-08-29 09:08:23.149116	f	\N	\N
561489fd-2fd0-41b3-9355-b4573c82685d	Music Teacher Training	Music teacher certification training	\N	music-teacher-training	d87f2778-e916-4ca4-8072-8682450ba275	1	17	t	2025-08-29 09:08:23.149116	f	\N	\N
6fcec46d-e97d-49f3-aa63-32a3bb7cf460	Negotiation Training	Negotiation skills training	\N	negotiation-training	d87f2778-e916-4ca4-8072-8682450ba275	1	18	t	2025-08-29 09:08:23.149116	f	\N	\N
7e9bf716-f2de-4218-8638-c3205a2591f7	Neonatal Resuscitation Program Lessons	Neonatal resuscitation training	\N	neonatal-resuscitation-program-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	19	t	2025-08-29 09:08:23.149116	f	\N	\N
e8798072-cf33-47e6-a25d-7330a55354f9	Personal Finance Instruction	Personal finance education	\N	personal-finance-instruction	d87f2778-e916-4ca4-8072-8682450ba275	1	20	t	2025-08-29 09:08:23.149116	f	\N	\N
f7e7bbda-76a7-4d5e-bfa4-071ea6abe0e9	Public Speaking Lessons	Public speaking training	\N	public-speaking-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	21	t	2025-08-29 09:08:23.149116	f	\N	\N
845cbbfd-e489-4fb8-b052-b5f36327343d	Real Estate Training	Real estate license training	\N	real-estate-training	d87f2778-e916-4ca4-8072-8682450ba275	1	22	t	2025-08-29 09:08:23.149116	f	\N	\N
16620c99-9d11-480b-8a93-3f9e4586bbde	Sales Training	Professional sales training	\N	sales-training	d87f2778-e916-4ca4-8072-8682450ba275	1	23	t	2025-08-29 09:08:23.149116	f	\N	\N
f1507b25-b037-41ed-adf7-2b7611f80dcd	Search Engine Optimization Training	SEO and digital marketing training	\N	seo-training	d87f2778-e916-4ca4-8072-8682450ba275	1	24	t	2025-08-29 09:08:23.149116	f	\N	\N
5043d47a-929e-41e7-887b-015c8f2369ca	Sign Language Lessons	Sign language instruction	\N	sign-language-lessons	d87f2778-e916-4ca4-8072-8682450ba275	1	25	t	2025-08-29 09:08:23.149116	f	\N	\N
84718412-7a4c-437a-b31a-ceeb2230775b	Social Security Advice and Consultation	Social security consultation	\N	social-security-advice-consultation	d87f2778-e916-4ca4-8072-8682450ba275	1	26	t	2025-08-29 09:08:23.149116	f	\N	\N
bf376a36-4f9d-4041-bf2e-749aca0b612c	Speech & Language Therapy	Speech and language therapy	\N	speech-language-therapy	d87f2778-e916-4ca4-8072-8682450ba275	1	27	t	2025-08-29 09:08:23.149116	f	\N	\N
ce106ca9-5c0c-47b2-8b00-62066a306d8e	Study Skills Training	Study skills development	\N	study-skills-training	d87f2778-e916-4ca4-8072-8682450ba275	1	28	t	2025-08-29 09:08:23.149116	f	\N	\N
08218f5b-318d-4281-9af6-cc8efad6079d	Teacher Training	Teacher certification training	\N	teacher-training	d87f2778-e916-4ca4-8072-8682450ba275	1	29	t	2025-08-29 09:08:23.149116	f	\N	\N
6d39668f-8998-4e10-ad42-e54cba2c7858	Typing Training	Typing skills training	\N	typing-training	d87f2778-e916-4ca4-8072-8682450ba275	1	30	t	2025-08-29 09:08:23.149116	f	\N	\N
983dc38d-19b0-4122-8b08-6ed4c3d9a410	Actor	Professional acting services	\N	actor-services	925e67a5-bca0-4de6-80b3-972dc8813e38	1	1	t	2025-08-29 09:08:38.226717	f	\N	\N
a134305d-fce4-4104-a85d-96ce861d5303	Aerial & Drone Photography	Aerial and drone photography services	\N	aerial-drone-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	2	t	2025-08-29 09:08:38.226717	f	\N	\N
f4b61234-5053-4e0e-8e73-3b608b064b35	Architectural Photography	Architectural photography services	\N	architectural-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	3	t	2025-08-29 09:08:38.226717	f	\N	\N
94bef275-999b-47c3-8442-44ad2e5febe8	Audio Production Specialists	Audio production and engineering	\N	audio-production-specialists	925e67a5-bca0-4de6-80b3-972dc8813e38	1	4	t	2025-08-29 09:08:38.226717	f	\N	\N
3957f1f7-b020-426b-b288-b7411cb2b562	AV Equipment Rental for Events	Audio/visual equipment rental	\N	av-equipment-rental-events	925e67a5-bca0-4de6-80b3-972dc8813e38	1	5	t	2025-08-29 09:08:38.226717	f	\N	\N
f86d270b-6259-42a2-b817-816e808c17d8	Boudoir Photography	Boudoir photography services	\N	boudoir-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	6	t	2025-08-29 09:08:38.226717	f	\N	\N
f917bd91-2ce3-4b7f-983a-e3e83d8eb3a3	Commercial & Corporate Photographers	Commercial and corporate photography	\N	commercial-corporate-photographers	925e67a5-bca0-4de6-80b3-972dc8813e38	1	7	t	2025-08-29 09:08:38.226717	f	\N	\N
5f06693e-2214-4404-8a0c-889b08283cfc	Commercial, Movie, or Music Videography	Commercial and music videography	\N	commercial-movie-music-videography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	8	t	2025-08-29 09:08:38.226717	f	\N	\N
54629ae4-c4c7-4f9b-83ee-8e45f9614639	Craft Party Planning	Craft party planning services	\N	craft-party-planning	925e67a5-bca0-4de6-80b3-972dc8813e38	1	9	t	2025-08-29 09:08:38.226717	f	\N	\N
66a60064-50b1-4f39-9ab4-78ab182433eb	Event & Party Photography	Event and party photography	\N	event-party-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	10	t	2025-08-29 09:08:38.226717	f	\N	\N
bc108c99-d786-4787-b70a-2fc7bfde3970	Event & Party Planners	Event and party planning services	\N	event-party-planners	925e67a5-bca0-4de6-80b3-972dc8813e38	1	11	t	2025-08-29 09:08:38.226717	f	\N	\N
67fe8925-a532-45b4-aefe-cc334b11c283	Event Decorator and Designing	Event decoration and design	\N	event-decorator-designing	925e67a5-bca0-4de6-80b3-972dc8813e38	1	12	t	2025-08-29 09:08:38.226717	f	\N	\N
7750046b-449d-40ea-964d-63cf65e71a5e	Event Videography	Event videography services	\N	event-videography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	13	t	2025-08-29 09:08:38.226717	f	\N	\N
f2b8ceb1-227d-4227-aa7d-b8c4192687b5	Funeral Services	Funeral planning and services	\N	funeral-services	925e67a5-bca0-4de6-80b3-972dc8813e38	1	14	t	2025-08-29 09:08:38.226717	f	\N	\N
8f29a9fa-42a1-4d55-a677-62cedb2e1650	Headshot Photographers	Professional headshot photography	\N	headshot-photographers	925e67a5-bca0-4de6-80b3-972dc8813e38	1	15	t	2025-08-29 09:08:38.226717	f	\N	\N
b84e6689-1bf7-4f93-b27b-8b9bf7de241e	Nature Photography	Nature and wildlife photography	\N	nature-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	16	t	2025-08-29 09:08:46.316969	f	\N	\N
38703fcc-68d6-46a6-9aa2-910bcfecfaad	Party Rental Supplies	Party equipment rental services	\N	party-rental-supplies	925e67a5-bca0-4de6-80b3-972dc8813e38	1	17	t	2025-08-29 09:08:46.316969	f	\N	\N
966e34cf-d052-46db-9c8e-5512898de692	Pet Photography	Pet and animal photography	\N	pet-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	18	t	2025-08-29 09:08:46.316969	f	\N	\N
5276376b-1b3b-4ef3-830f-02f8973df06a	Portrait Photographers	Portrait photography services	\N	portrait-photographers	925e67a5-bca0-4de6-80b3-972dc8813e38	1	19	t	2025-08-29 09:08:46.316969	f	\N	\N
720ab95c-95c7-4a24-912a-e16db2714fd7	Property Photography	Real estate photography services	\N	property-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	20	t	2025-08-29 09:08:46.316969	f	\N	\N
1767abd8-833e-4ffb-a9bc-b3c7e5817ba6	Sports Photography	Sports photography services	\N	sports-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	21	t	2025-08-29 09:08:46.316969	f	\N	\N
b3b9f435-803b-4f67-aa96-5439112abab8	Staging and Trussing	Event staging and trussing services	\N	staging-trussing	925e67a5-bca0-4de6-80b3-972dc8813e38	1	22	t	2025-08-29 09:08:46.316969	f	\N	\N
4d37f630-a6da-4a9a-a674-7ba7cef79d1e	Video Design & Production	Video design and production services	\N	video-design-production	925e67a5-bca0-4de6-80b3-972dc8813e38	1	23	t	2025-08-29 09:08:46.316969	f	\N	\N
b9e7ef1f-2574-46ca-be87-7a480ae4bbf3	Video Editing	Professional video editing services	\N	video-editing	925e67a5-bca0-4de6-80b3-972dc8813e38	1	24	t	2025-08-29 09:08:46.316969	f	\N	\N
1f3f6d72-79eb-4c58-a92b-6150530b1ab6	Wedding Decorating	Wedding decoration services	\N	wedding-decorating	925e67a5-bca0-4de6-80b3-972dc8813e38	1	25	t	2025-08-29 09:08:46.316969	f	\N	\N
974ccb0f-a8f8-46ac-b5ef-7e42bf7586f0	Wedding Planning	Wedding planning services	\N	wedding-planning	925e67a5-bca0-4de6-80b3-972dc8813e38	1	27	t	2025-08-29 09:08:46.316969	f	\N	\N
b336dd47-c786-4285-b745-19243e90bdb2	Wedding Stationery	Wedding stationery and invitations	\N	wedding-stationery	925e67a5-bca0-4de6-80b3-972dc8813e38	1	28	t	2025-08-29 09:08:46.316969	f	\N	\N
437671cb-91a9-4eee-93a6-d5263156edb5	Health and Wellness	Comprehensive health and wellness services including therapy, medical care, and alternative treatments	\N	health-and-wellness	\N	1	0	t	2025-08-29 12:01:12.532512	f	\N	\N
0e3398d0-628a-48be-9b8b-31130ceb8568	Advertising and Media Buying	Professional advertising and media buying services for businesses	\N	advertising-and-media-buying	\N	1	0	t	2025-08-29 12:01:13.207367	f	\N	\N
bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	Copywriting Services	Professional copywriting services for marketing, advertising, and content creation	\N	copywriting-services	\N	1	0	t	2025-08-29 12:01:14.135338	f	\N	\N
52ef143d-9161-442d-b6dc-40be15b611bd	Aerial, Home Cinema & Networking	Technology installation and networking services for homes and businesses	\N	aerial-home-cinema-networking	\N	1	0	t	2025-08-29 12:01:16.524435	f	\N	\N
eec285d0-c061-4200-89ec-f67836e5df7e	Development and Software	Software development and programming services	\N	development-and-software	\N	1	0	t	2025-08-29 12:01:17.372842	f	\N	\N
6290a089-0e1e-46fc-91e0-01408771df44	Heating, Hot Water & Air Conditioning	HVAC installation, maintenance, and repair services	\N	heating-hot-water-air-conditioning	\N	1	0	t	2025-08-29 12:01:18.463363	f	\N	\N
001d9578-b01e-484c-b986-616e43f2d0e7	Repair & Technical Support	Equipment repair and technical support services	\N	repair-technical-support	\N	1	0	t	2025-08-29 12:01:19.446328	f	\N	\N
ff78e6af-d974-48ce-8f3f-86ff16f205af	Transport	Transportation and vehicle services	\N	transport	\N	1	0	t	2025-08-29 12:01:20.180419	f	\N	\N
385d6e45-d013-4051-853f-400b15d3e997	Entertainment	Professional entertainment services for events and parties	\N	entertainment	\N	1	0	t	2025-08-29 12:01:20.978142	f	\N	\N
0aef9322-4af7-4d3f-a14b-31d6c10ccd4c	Electrical & Lighting	Electrical installation, repair, and lighting services	\N	electrical-lighting	\N	1	0	t	2025-08-29 12:01:21.83528	f	\N	\N
54f486d2-203c-4f48-b4ba-af5b0e30dc13	Acupuncture & Acupressure	\N	\N	acupuncture-acupressure	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:52.157881	f	\N	\N
ece24b87-52a8-4461-81a4-6d21d70b3386	Addiction Therapy	\N	\N	addiction-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:52.932235	f	\N	\N
6791db0e-b992-444b-9d12-61abf9e15189	Adolescent Counselling	\N	\N	adolescent-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:53.832003	f	\N	\N
98ebd610-ebbf-43ea-83b6-b270525bc27a	Allergy & Intolerance Testing	\N	\N	allergy-intolerance-testing	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:54.833347	f	\N	\N
884b9fe2-73a0-4a9c-8fde-a5b3c494ca09	Alternative Healing	\N	\N	alternative-healing	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:55.696393	f	\N	\N
84180ed8-af8a-4415-bcfe-18f2fbbed068	Aromatherapy	\N	\N	aromatherapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:56.580634	f	\N	\N
1ee68c32-2d48-43ba-9550-c12cb2a1de2e	Art Therapy	\N	\N	art-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:57.577819	f	\N	\N
e494eb00-9525-4061-9b5c-d71226b9162f	Beauticians	\N	\N	beauticians	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:58.343143	f	\N	\N
2015904f-ab6a-4856-81cf-0c925a7c1f03	Bereavement Counselling	\N	\N	bereavement-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:01:59.322428	f	\N	\N
cd802074-3086-4188-bff9-10395df28b8e	Cancer Counselling	\N	\N	cancer-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:00.258417	f	\N	\N
32649b05-4b03-42b3-8a3c-e99ba7bbff66	Child Counselling	\N	\N	child-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:07.99132	f	\N	\N
4e88c488-b9a9-49c5-9b05-2a3d97cf0c48	Chiropractor	\N	\N	chiropractor	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:08.783321	f	\N	\N
b513e7aa-9c5f-4cd2-96e1-717f4d5b57a2	Cognitive Behaviour Therapy	\N	\N	cognitive-behaviour-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:09.720437	f	\N	\N
22db3eb6-d4b9-4f0f-8c2f-ea4a245d73f7	Comfort Pets	\N	\N	comfort-pets	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:10.624918	f	\N	\N
957e8f65-7b05-4cf7-a258-3926f8905dc6	Complementary Therapy	\N	\N	complementary-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:11.553827	f	\N	\N
cbe065ce-4e15-405d-a5ef-ec49442b16a6	Counselling	\N	\N	counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:12.378061	f	\N	\N
42b7522b-4bb0-4e33-8748-ab6bb5de9fa0	Couples Counselling	\N	\N	couples-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:13.238013	f	\N	\N
a74aea37-92aa-4d8c-a4c6-1e10aede04ea	Dentists	\N	\N	dentists	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:14.124135	f	\N	\N
c72459d6-2d70-4d2e-ac57-2da9d96012b1	Depression Counselling	\N	\N	depression-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:14.993351	f	\N	\N
e069230b-40ca-41ba-a279-9b6fdace1dfb	Dynamic Interpersonal Therapy	\N	\N	dynamic-interpersonal-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:15.969582	f	\N	\N
62469db9-2d11-4d29-b851-685aabb01ed5	Employee Assistance Programmes	\N	\N	employee-assistance-programmes	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:16.920529	f	\N	\N
fa6ace51-bf73-4bb3-8ba1-cad756e1e6d0	Family Counselling	\N	\N	family-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:17.727138	f	\N	\N
752c5ad9-9eba-487f-a3e4-a6348ac16c1b	Gambling Therapy	\N	\N	gambling-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:18.614424	f	\N	\N
0392a286-3b49-445f-a24c-f769c81b4e11	Hair Loss Treatment	\N	\N	hair-loss-treatment	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:19.594827	f	\N	\N
c7f64657-02dc-4899-a202-cfba5135a85e	Hearing Aids	\N	\N	hearing-aids	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:20.44249	f	\N	\N
48c1372a-bd44-485b-a916-fc64f163a4bb	Holistic Therapy	\N	\N	holistic-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:21.369498	f	\N	\N
f2979e3e-56bc-4c60-9237-8ab87df4b8ed	Homeopathy	\N	\N	homeopathy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:22.186164	f	\N	\N
f48fe698-5b0f-4db1-8aea-f7b7526fa562	Hypnotherapy	\N	\N	hypnotherapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:23.00878	f	\N	\N
ec1f619a-edd0-48f4-a7e4-5a2c60b44d02	Iridology	\N	\N	iridology	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:23.846958	f	\N	\N
089b35c4-247e-4721-8840-cd693bd85759	Jungian Psychoanalysis	\N	\N	jungian-psychoanalysis	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:24.861422	f	\N	\N
498f59b4-cfd0-4569-b8be-4d3061779a4f	Laser Eye Surgery	\N	\N	laser-eye-surgery	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:32.368483	f	\N	\N
20c3a6ef-af64-4e94-8963-4b4d34812350	Life Coaching	\N	\N	life-coaching	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:33.190213	f	\N	\N
5b64909a-462c-44ed-8e19-2649d09ca675	Massage Therapy	\N	\N	massage-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:33.956684	f	\N	\N
244288ac-cb8d-4e5b-90c0-4f0d683247a3	Massage Training	\N	\N	massage-training	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:34.787902	f	\N	\N
6292aef6-1247-4349-a88c-aa9cad34e0af	Medical Alert Pendants	\N	\N	medical-alert-pendants	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:35.836468	f	\N	\N
6e332dde-eeba-4f29-b8be-9c25570a54ec	Neurodiversity Testing	\N	\N	neurodiversity-testing	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:36.909672	f	\N	\N
564f9eca-91aa-4d60-87e6-2281c8ed2747	Nutritionists & Dietitians	\N	\N	nutritionists-dietitians	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:37.864696	f	\N	\N
fad28775-d0cf-45c6-b33b-02815dfd5f91	Osteopathy	\N	\N	osteopathy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:38.716226	f	\N	\N
547c3bf3-9326-4127-b301-a6ee0f926274	Physical Therapy	\N	\N	physical-therapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:39.537874	f	\N	\N
ccd68210-8575-4089-86ca-75600bf54401	Podiatry & Chiropodists	\N	\N	podiatry-chiropodists	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:40.698275	f	\N	\N
d7556eae-7d47-41e2-b27e-e4f518533ea1	Post Natal Depression	\N	\N	post-natal-depression	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:41.728436	f	\N	\N
7924baf6-6109-4111-8313-0da2ccf490dd	Private Doctors	\N	\N	private-doctors	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:42.577692	f	\N	\N
948c3cfa-88cf-4021-85b5-f57a1d9fcf1c	Private Psychiatry	\N	\N	private-psychiatry	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:43.539895	f	\N	\N
43641b0d-b837-43f0-9d3d-3f4f1f116200	Psychodynamic Psychotherapy	\N	\N	psychodynamic-psychotherapy	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:44.42417	f	\N	\N
7d64ad9e-d5f6-4a87-bc27-7c9b8614f99b	Psychologists	\N	\N	psychologists	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:45.255875	f	\N	\N
fac7756d-14c7-4a8a-b790-fa8943d94ff6	Reflexology	\N	\N	reflexology	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:48.340717	f	\N	\N
c32bb5c7-d0e0-4dd0-8823-49a36572c1fd	Reiki Healing	\N	\N	reiki-healing	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:48.761212	f	\N	\N
161fac0d-20ec-43fd-84c8-bbfb00c3230b	Relationship and Marriage Counselling	\N	\N	relationship-marriage-counselling	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:49.775871	f	\N	\N
311286af-0e05-41d6-9c61-b78686332585	Shiatsu	\N	\N	shiatsu	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:57.790286	f	\N	\N
489c84b1-bf24-4057-bfcc-d5d65dc0e42c	Sophrology	\N	\N	sophrology	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:58.439908	f	\N	\N
11083f42-8423-4c21-9cc3-b4230c20cb60	Stylists	\N	\N	stylists	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:02:59.323954	f	\N	\N
1bda134a-4b2a-4def-9d81-f8c7e2e58e6d	Therapist	\N	\N	therapist	437671cb-91a9-4eee-93a6-d5263156edb5	1	0	t	2025-08-29 12:03:00.230859	f	\N	\N
cc671cda-ed2f-4a70-9536-50654a82a908	Advertising	\N	\N	advertising	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:01.877907	f	\N	\N
a5504a38-63f9-4789-852e-965b6d0498df	Advertising Copywriting	\N	\N	advertising-copywriting	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:02.837043	f	\N	\N
77279dc2-3f1f-4b3c-88d5-ba56c569eba5	Online Media Buying	\N	\N	online-media-buying	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:03.812303	f	\N	\N
13d29dc9-3e34-4c89-888c-d3ffd51e1513	Print Media Purchasing	\N	\N	print-media-purchasing	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:04.751926	f	\N	\N
217629d7-ac00-4e86-88d0-cce2111f3dd8	Radio Airtime Purchasing	\N	\N	radio-airtime-purchasing	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:05.726575	f	\N	\N
1969fdf5-8a44-40f4-974f-1ba56a59bf0e	Straplines and Slogans	\N	\N	straplines-slogans	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:06.90391	f	\N	\N
3cde1416-2831-4169-8524-9e65f3e9550f	TV Media Buying	\N	\N	tv-media-buying	0e3398d0-628a-48be-9b8b-31130ceb8568	1	0	t	2025-08-29 12:03:07.906115	f	\N	\N
0ebc3a6d-59a3-47f6-a545-51cd43d73f36	Advertising Copywriting	\N	\N	advertising-copywriting-services	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:09.735372	f	\N	\N
cdf9fbc8-d6ec-49d5-98ce-7a4f55b35fe1	Articles and Report Writing	\N	\N	articles-report-writing	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:10.694658	f	\N	\N
73b26086-da1c-435a-874f-a9a49fff8827	Brochure Copywriting	\N	\N	brochure-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:11.733972	f	\N	\N
439edbee-0997-4404-862f-849336cddf55	Case Study Copywriting	\N	\N	case-study-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:12.711856	f	\N	\N
17cf10a8-1a02-4886-acb3-bd8ba07c720f	Email Copywriting	\N	\N	email-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:13.601424	f	\N	\N
ed42c1fc-50dd-4d16-9cbd-f43096bcdaeb	Marketing Copywriting	\N	\N	marketing-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:14.576987	f	\N	\N
7dd2560f-d0cb-4617-980b-a188f125064c	PPC Advert Copywriting	\N	\N	ppc-advert-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:15.63137	f	\N	\N
d9a69c23-387e-4bae-8dae-91efda9ee6a2	Script Writing Services	\N	\N	script-writing-services	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:16.574124	f	\N	\N
6652b32e-df7b-469f-8218-acee170029c3	SEO Copywriting and Content	\N	\N	seo-copywriting-content	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:17.683367	f	\N	\N
7c3c2b3f-0871-4b7d-b29a-65c7549fc39d	Website Copywriting	\N	\N	website-copywriting	bdd0ebcd-c73a-4bc5-bda2-fa858b24b5de	1	0	t	2025-08-29 12:03:26.002068	f	\N	\N
1bb56376-01fc-4184-b65f-c3149083fbfd	Engagement Photography	\N	\N	engagement-photography	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:31.720383	f	\N	\N
7d6758d8-aba2-4845-b3cb-ff96bd1281cf	General Photography	\N	\N	general-photography	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:34.44432	f	\N	\N
77081f47-828d-4826-be0f-336691766c94	Models	\N	\N	models	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:36.205125	f	\N	\N
4fd06645-07e3-45ac-a891-90a68f677e2b	Passport, Visa and ID Photography	\N	\N	passport-visa-id-photography	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:38.194498	f	\N	\N
b9e5cfa0-ba6d-41ef-b1b7-5f1b8ff74197	Photo Scanning	\N	\N	photo-scanning	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:40.038678	f	\N	\N
9b6d009e-cbc4-433e-b07e-7a0b81ea9388	Photography Assistants	\N	\N	photography-assistants	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:40.834954	f	\N	\N
839495b0-7347-4240-a6f9-d7895ce32189	Wedding Videography	\N	\N	wedding-videography	c71c576f-6a80-40a2-9317-beed2e4eb639	1	0	t	2025-08-29 12:03:53.740794	f	\N	\N
f080509d-871a-4dd1-95b9-ec63dddd1725	Aerial Installation	\N	\N	aerial-installation	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:03:55.378208	f	\N	\N
eedb558a-28fa-4a6e-82c4-e1275ae9c6a2	HR Services	\N	\N	hr-services	0297c881-9862-4dac-bb56-1f7e08e83bf8	1	0	t	2025-08-29 12:13:55.554239	f	\N	\N
c790e0cd-0c67-4086-bead-a5ed367bdd05	Aerial Repairs & Maintenance	\N	\N	aerial-repairs-maintenance	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:03:56.377303	f	\N	\N
686893a2-0f83-4ba1-b640-4e1d90e09a48	Digital Home Networking	\N	\N	digital-home-networking	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:03:57.276589	f	\N	\N
9880962b-43e1-4081-8be4-5d1854a1b05c	Home Automation Services	\N	\N	home-automation-services	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:03:58.266959	f	\N	\N
080b7102-e4b5-4b53-9a1d-ec6e09dca109	Satellite & Set Top Boxes	\N	\N	satellite-set-top-boxes	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:03:59.381212	f	\N	\N
e35364e9-e577-40b2-987f-a8dd734c05cc	Thermostat Installation & Repair	\N	\N	thermostat-installation-repair	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:04:00.37174	f	\N	\N
c105d6f4-ee94-4136-a55c-fa192298bacb	TV & Home Theatre Installation or Mounting	\N	\N	tv-home-theatre-installation-mounting	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:04:01.602463	f	\N	\N
9ca4eabe-eb79-48f2-a873-c5b5eea651b6	TV & Home Theatre Servicing	\N	\N	tv-home-theatre-servicing	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:04:02.494326	f	\N	\N
4642b10d-123a-42f9-a84a-37c5dad2931a	TV Installation & Mounting	\N	\N	tv-installation-mounting	52ef143d-9161-442d-b6dc-40be15b611bd	1	0	t	2025-08-29 12:04:03.456363	f	\N	\N
1b8ca3e8-e449-45aa-8a07-03658c76b239	AI Development	\N	\N	ai-development	eec285d0-c061-4200-89ec-f67836e5df7e	1	0	t	2025-08-29 12:04:05.132229	f	\N	\N
943b3b46-6f7e-40d1-a578-fcf71eb5201c	Coding Tuition	\N	\N	coding-tuition	eec285d0-c061-4200-89ec-f67836e5df7e	1	0	t	2025-08-29 12:04:06.248857	f	\N	\N
555c1d8e-dea1-4447-b7d8-2ae488bb732f	Database Development	\N	\N	database-development	eec285d0-c061-4200-89ec-f67836e5df7e	1	0	t	2025-08-29 12:04:07.065951	f	\N	\N
21f262d9-254c-4c34-bde5-60cd02932a0c	Software Testing	\N	\N	software-testing	eec285d0-c061-4200-89ec-f67836e5df7e	1	0	t	2025-08-29 12:04:09.737529	f	\N	\N
61614e15-da4d-4157-8191-b9972df72459	Air Conditioning Installation	\N	\N	air-conditioning-installation	6290a089-0e1e-46fc-91e0-01408771df44	1	0	t	2025-08-29 12:04:12.460224	f	\N	\N
e37bc9dd-2d4a-44ea-a505-8fe68e4cb790	Air Conditioning Service & Repair	\N	\N	air-conditioning-service-repair	6290a089-0e1e-46fc-91e0-01408771df44	1	0	t	2025-08-29 12:04:13.436166	f	\N	\N
ddf74d59-8699-494f-a233-abe98555efeb	Plumbing & Drainage	Professional plumbing and drainage services for homes and businesses	\N	plumbing-drainage	\N	1	0	t	2025-08-29 12:05:07.184385	f	\N	\N
5483e3c2-690e-4693-94c9-cad5a0c97648	Language Classes	Professional language learning and tutoring services	\N	language-classes	\N	1	0	t	2025-08-29 12:05:07.87043	f	\N	\N
32240183-1b43-4e3f-92d0-b2e99ba05656	Writing, Translation and Transcription	Professional writing, translation, and transcription services	\N	writing-translation-transcription	\N	1	0	t	2025-08-29 12:05:08.836405	f	\N	\N
b2aa4bd7-ce8c-418b-a711-7eea01a5cbd6	Employment Law	Employment law and arbitration services	\N	employment-law	\N	1	0	t	2025-08-29 12:05:09.777964	f	\N	\N
06cddae7-2819-4f2c-92f8-4ac6aa423235	Gardening & Landscaping	Professional gardening, landscaping, and outdoor services	\N	gardening-landscaping	\N	1	0	t	2025-08-29 12:05:10.520665	f	\N	\N
88a70087-9530-469d-be9f-80dcd510ca9c	Recreational Lessons	Sports, fitness, and recreational activity lessons	\N	recreational-lessons	\N	1	0	t	2025-08-29 12:05:11.567886	f	\N	\N
65a9b3ae-9b6d-4f53-9dbc-879ac16977d9	Architects, Surveyors & Planners	Professional architectural, surveying, and planning services	\N	architects-surveyors-planners	\N	1	0	t	2025-08-29 12:05:12.618679	f	\N	\N
45f1bbbe-816f-4818-8c71-9aa3f513b3ca	Crafts	Custom crafts, artistic services, and handmade products	\N	crafts	\N	1	0	t	2025-08-29 12:05:13.506997	f	\N	\N
8938eff7-964c-4382-8031-fcd92023174e	Builders	Professional building and construction services	\N	builders	\N	1	0	t	2025-08-29 12:05:14.270529	f	\N	\N
9e0f73ab-a2c2-4b38-9127-50581e4ef112	Driveways, Decking, Patios & Porches	Outdoor construction and maintenance services	\N	driveways-decking-patios-porches	\N	1	0	t	2025-08-29 12:05:15.453952	f	\N	\N
2abeaba1-e904-434a-ba3f-36d5bdb4c500	Personal	Personal care and lifestyle services	\N	personal	\N	1	0	t	2025-08-29 12:05:16.292748	f	\N	\N
d3878872-fbdf-4f91-97a8-c6967c5446ed	Aquarium Services	\N	\N	aquarium-services	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:27.036758	f	\N	\N
954a77bb-ab11-4028-9667-ac1d413a7db5	Bathroom & Shower Plumbing	\N	\N	bathroom-shower-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:27.650873	f	\N	\N
d9a0bddd-bdbd-4fbe-a03a-dd74884d9909	Bathroom Installation & Remodel	\N	\N	bathroom-installation-remodel	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:28.762592	f	\N	\N
8af8a7fd-a6a9-406f-b5b0-67fb1e5f42df	Bathroom Repair	\N	\N	bathroom-repair	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:29.535969	f	\N	\N
4ed0feb0-c584-492a-9536-9b679cf04dd6	Boiler Installation or Replacement	\N	\N	boiler-installation-replacement-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:30.716669	f	\N	\N
b43e1775-458c-4c4d-82f7-0b276299f5a4	Boiler Repair or Maintenance	\N	\N	boiler-repair-maintenance-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:31.721385	f	\N	\N
111d42b5-3cbe-4515-94a0-0ab153b427de	Borehole Services	\N	\N	borehole-services	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:32.704473	f	\N	\N
3044b645-97cb-44f6-a1b8-079779f2b0d1	Central Heating System Installation & Replacement	\N	\N	central-heating-installation-replacement-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:33.788036	f	\N	\N
460ae9ec-d18a-4878-b8f4-dddf6ab63126	Central Heating System Repair & Maintenance	\N	\N	central-heating-repair-maintenance-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:34.836724	f	\N	\N
44a0a00f-fcb7-4d31-a7ce-bd0c49b268fc	Dishwasher Installation	\N	\N	dishwasher-installation-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:35.784779	f	\N	\N
3dd6e566-3d10-4d8f-a9ee-2e4305eeedb9	Gas Appliance Installation	\N	\N	gas-appliance-installation-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:37.887632	f	\N	\N
5a6d4ac5-3c92-4d5f-81e8-7dd299ae1126	Gas Appliance Maintenance or Repair	\N	\N	gas-appliance-maintenance-repair-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:38.859946	f	\N	\N
0413a517-f5b4-4e00-87cb-0f3e8372e6bb	Gas Safety Check	\N	\N	gas-safety-check-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:39.815726	f	\N	\N
0a3e38e2-771d-458a-98c4-d893b8748ebf	General Plumbing	\N	\N	general-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:40.585024	f	\N	\N
abf7e914-4225-4490-ada5-bcd90dc08eeb	Gutter Cleaning	\N	\N	gutter-cleaning-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:41.561324	f	\N	\N
7f74f5af-303f-40e1-a6ad-1eca5fba9c19	Gutter Installation or Replacement	\N	\N	gutter-installation-replacement	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:43.231066	f	\N	\N
0c4aa692-1951-494c-9577-3bc78b98c535	Gutter Repairs & Maintenance	\N	\N	gutter-repairs-maintenance	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:43.62925	f	\N	\N
aa43fce1-c714-4caf-aecc-f6ea34554052	Hot Tub and Spa Installation, Maintenance & Cleaning	\N	\N	hot-tub-spa-installation-maintenance-cleaning-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:44.739525	f	\N	\N
9719d196-8aa1-428a-972f-0bb13c449afc	Hot Tub and Spa Repair	\N	\N	hot-tub-spa-repair-plumbing	ddf74d59-8699-494f-a233-abe98555efeb	1	0	t	2025-08-29 12:05:45.78732	f	\N	\N
e8daf67b-9a7a-4f22-a6c5-ffb2d3d663a7	Arabic Classes	\N	\N	arabic-classes	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:55.435606	f	\N	\N
e046b898-0c5b-4df6-89b8-e5fc7eb0d86a	Chinese Lessons	\N	\N	chinese-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:56.253241	f	\N	\N
cf534525-4219-4705-bc30-02ba5b67c83c	Dutch Lessons	\N	\N	dutch-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:57.022863	f	\N	\N
3f408f03-cc13-48ec-9c7b-1673d44b22db	English Lessons	\N	\N	english-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:57.832094	f	\N	\N
d041d2cb-d131-4638-8c43-9ba4c8488d22	English Lessons For Adults	\N	\N	english-lessons-adults	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:58.831246	f	\N	\N
22a0ac42-37d0-4a58-9b3a-c4b8983f891e	French Lessons	\N	\N	french-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:05:59.725422	f	\N	\N
f49fc6d2-7bf9-4668-90e6-0a097e2a1861	German Lessons	\N	\N	german-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:00.549938	f	\N	\N
d4a94bdc-c842-412e-98de-a931a7f156c4	Italian Lessons	\N	\N	italian-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:01.40713	f	\N	\N
5edf367d-a174-47eb-8111-b65724298b89	Italian Lessons For Adults	\N	\N	italian-lessons-adults	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:02.307978	f	\N	\N
39a6c57a-0388-47e0-8bbc-dd1b88038cc1	Japanese Lessons	\N	\N	japanese-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:03.187224	f	\N	\N
014287d0-8b2a-4080-af5b-4f1e93e7e542	Polish Lessons	\N	\N	polish-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:04.066907	f	\N	\N
733800ad-b708-4e29-ad08-7e313a5d291b	Portuguese Lessons	\N	\N	portuguese-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:05.118928	f	\N	\N
fad147ec-010c-49c7-b641-ebb527630afb	Russian Lessons	\N	\N	russian-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:06.050861	f	\N	\N
d333bda5-a224-4949-b8bf-f36854832442	Spanish Lessons	\N	\N	spanish-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:08.146017	f	\N	\N
0705097d-b8fb-472f-bcc2-207232a0f600	Spanish Lessons For Adults	\N	\N	spanish-lessons-adults	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:08.52638	f	\N	\N
cccdc48a-16c4-4dfc-ab2f-7d401fd841c6	Turkish Lessons	\N	\N	turkish-lessons	5483e3c2-690e-4693-94c9-cad5a0c97648	1	0	t	2025-08-29 12:06:08.770537	f	\N	\N
3c649992-cb77-437d-8ce5-5d0bc240d0df	Arabic Translation	\N	\N	arabic-translation	32240183-1b43-4e3f-92d0-b2e99ba05656	1	0	t	2025-08-29 12:06:09.929269	f	\N	\N
ff1814c2-8c5c-4ea4-96ee-30599bbd1b4a	Cantonese Translation	\N	\N	cantonese-translation	32240183-1b43-4e3f-92d0-b2e99ba05656	1	0	t	2025-08-29 12:06:10.953524	f	\N	\N
563f2601-bd13-42a3-9290-cb7ac2aa22a9	Chinese Translation	\N	\N	chinese-translation	32240183-1b43-4e3f-92d0-b2e99ba05656	1	0	t	2025-08-29 12:06:12.78571	f	\N	\N
b6bb32bf-5bc4-4a0e-ad1b-1e840cdf5ab5	CV Writing	\N	\N	cv-writing	32240183-1b43-4e3f-92d0-b2e99ba05656	1	0	t	2025-08-29 12:06:13.048572	f	\N	\N
cc068d1b-7d54-4c49-8e44-a6b8df02c1cf	Arbitration Services	\N	\N	arbitration-services	b2aa4bd7-ce8c-418b-a711-7eea01a5cbd6	1	0	t	2025-08-29 12:06:23.405791	f	\N	\N
8c2a7a36-c3bf-4e78-a531-4020927088b1	Employment Law Specialists	\N	\N	employment-law-specialists	b2aa4bd7-ce8c-418b-a711-7eea01a5cbd6	1	0	t	2025-08-29 12:06:24.262146	f	\N	\N
442faf52-a58c-412d-8022-0f212e59c066	Astrology Reading	\N	\N	astrology-reading	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:26.188622	f	\N	\N
9f905738-f1bf-44ad-b89a-5b0adc786f5c	Au Pair Agencies	\N	\N	au-pair-agencies	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:27.249918	f	\N	\N
416ac687-79cf-47f2-af7d-ecef7632ceba	Auctioneers	\N	\N	auctioneers	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:28.1271	f	\N	\N
56be6cf6-d8ce-4a50-991c-cc0563e1ba7f	Baby Sitting	\N	\N	baby-sitting	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:29.063524	f	\N	\N
24b039e8-2fcb-4cc0-80c5-97cd163175ef	Bodyguard Services	\N	\N	bodyguard-services	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:29.91904	f	\N	\N
cf82ed7e-f374-4072-9880-4a46c4492a41	Child Minding	\N	\N	child-minding	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:30.7323	f	\N	\N
dcf2b00c-5703-4600-9187-27d66349c44d	Counselling	\N	\N	counselling-personal	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:31.798647	f	\N	\N
9d8edf95-aa71-48c4-8b26-e96e515e7c72	Domiciliary Nursing Care	\N	\N	domiciliary-nursing-care	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:32.850316	f	\N	\N
6c156c9d-5ab7-46a4-9070-e16338acb8ad	Dry Cleaning & Laundry Services	\N	\N	dry-cleaning-laundry-services	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:33.824897	f	\N	\N
35ad387b-6119-4586-aba2-1aa621b70286	Errand Running & Concierge	\N	\N	errand-running-concierge	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:34.976832	f	\N	\N
cef97653-686c-4c1b-9e57-2682e8b05ba7	Family Counselling	\N	\N	family-counselling-personal	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:35.923186	f	\N	\N
f9637ef1-1247-4d30-aba1-835877cbcf82	Financial Advisors	\N	\N	financial-advisors	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:36.825404	f	\N	\N
d3c0ce44-a917-48fb-a9f3-1dfe7f41ef36	Genealogy	\N	\N	genealogy	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:37.71812	f	\N	\N
b562610c-8a64-4d28-bc8e-7a9264e30bc5	Home & Domiciliary Care	\N	\N	home-domiciliary-care	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:38.869346	f	\N	\N
ac1ea9a0-f98e-4c9f-bde5-c13229050414	House Sitting	\N	\N	house-sitting	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:39.82708	f	\N	\N
0bee6057-c8a9-40a8-a41d-82434ede31b4	Identity Theft Restoration	\N	\N	identity-theft-restoration	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:40.795804	f	\N	\N
c2b72e73-0425-4f40-a87b-3391d9998066	Insurers	\N	\N	insurers	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:41.70252	f	\N	\N
f06abb7a-5bbf-4b40-9a8a-a6fb93771350	Investment Advisors	\N	\N	investment-advisors	2abeaba1-e904-434a-ba3f-36d5bdb4c500	1	0	t	2025-08-29 12:06:42.619526	f	\N	\N
3f390dd1-1dcb-4647-996e-8b62d51dc3c6	Arts & Crafts Lessons	Creative arts and crafts instruction services	\N	arts-crafts-lessons	\N	1	0	t	2025-08-29 12:12:19.712591	f	\N	\N
79cf6622-f540-48e5-ac97-b12b9aa231bc	Business Essentials	Core business and administrative services	\N	business-essentials	\N	1	0	t	2025-08-29 12:12:20.038617	f	\N	\N
0297c881-9862-4dac-bb56-1f7e08e83bf8	HR and Recruitment Services	Human resources and recruitment services	\N	hr-recruitment-services	\N	1	0	t	2025-08-29 12:12:20.748811	f	\N	\N
85c92d62-b195-4e67-8c2a-babdc269303a	Sports & Fitness	Sports coaching, fitness training, and physical activity lessons	\N	sports-fitness	\N	1	0	t	2025-08-29 12:12:21.735816	f	\N	\N
b8643cb2-06b7-4b19-9335-d8868dac1731	Craftsmen	Specialized craftwork and custom construction services	\N	craftsmen	\N	1	0	t	2025-08-29 12:12:23.510061	f	\N	\N
510f174e-30cd-4c9d-9bab-b922d755ec2d	Legal	Legal services and representation	\N	legal	\N	1	0	t	2025-08-29 12:12:24.180568	f	\N	\N
4d9ca02c-8e43-401f-8e89-64addebf4c9a	Children Entertainment	Entertainment services for children and family events	\N	children-entertainment	\N	1	0	t	2025-08-29 12:12:30.507269	f	\N	\N
f72b6101-0142-4aac-95c4-ba4f33922684	Audio Production Lessons	\N	\N	audio-production-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:31.918162	f	\N	\N
8941c642-a2ea-43ae-9d2f-9a6938f7286a	Calligraphy Lessons	\N	\N	calligraphy-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:32.874411	f	\N	\N
88072b99-9fcf-48c7-a3ea-2782e244bebd	Creative and Performing Arts Instruction	\N	\N	creative-performing-arts-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:33.978675	f	\N	\N
9c4c0a1a-89e6-488c-9b25-bdba9287550c	Crocheting Lessons	\N	\N	crocheting-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:35.424468	f	\N	\N
097c2ba6-3963-431e-8176-8b0cb0e16dba	Drawing Classes	\N	\N	drawing-classes	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:35.827508	f	\N	\N
13ef08e5-c9be-4982-a964-02e63ff6a49a	Fabric Arts Lessons	\N	\N	fabric-arts-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:36.72714	f	\N	\N
9e5c77fb-19ee-44cf-aa43-7f25dd451701	Fashion and Costume Design Instruction	\N	\N	fashion-costume-design-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:37.756638	f	\N	\N
7f6f3b33-fd13-4cfe-a600-ce26b5970589	Filmmaking Lessons	\N	\N	filmmaking-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:38.642733	f	\N	\N
fcea586e-8b19-433b-8a39-42356a642be4	Flower Arranging Instruction	\N	\N	flower-arranging-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:39.626479	f	\N	\N
5daa9792-c478-46d2-b87a-45bba5888ca2	Furniture Design Lessons	\N	\N	furniture-design-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:40.63582	f	\N	\N
053f1bb2-65a3-4eb6-b273-71f10f00bc02	Gardening Lessons	\N	\N	gardening-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:41.446782	f	\N	\N
6d928114-a07b-4b1d-8dbe-cd5b8dc03b40	Glass Art Lessons	\N	\N	glass-art-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:42.409848	f	\N	\N
953bd5d6-bdeb-4cde-8fe5-a6c0b0bfdacd	Glass Blowing Lessons	\N	\N	glass-blowing-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:43.329026	f	\N	\N
340c3d03-9725-4aed-b21f-5d41b3536f32	Graphic Design Instruction	\N	\N	graphic-design-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:44.155811	f	\N	\N
a8aeb854-97fb-4e20-a78f-1140cb71224a	Jewellery Making Lessons	\N	\N	jewellery-making-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:45.104575	f	\N	\N
cee71ae5-a7fa-4ae0-8c5b-165d2b69f426	Knitting Lessons	\N	\N	knitting-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:46.0333	f	\N	\N
d5b50447-1e69-4fe2-b612-a708aab6d231	Metalworking Instruction	\N	\N	metalworking-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:46.944417	f	\N	\N
e0c8d986-582b-4c4b-bb7d-8d86409cadcf	Painting Classes	\N	\N	painting-classes	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:47.868203	f	\N	\N
d5eabde9-2581-4c7a-9a11-b8de214b88ea	Photography Classes	\N	\N	photography-classes	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:48.870934	f	\N	\N
d8032315-fedc-4148-bad5-bfc5e36757d2	Pottery Classes	\N	\N	pottery-classes	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:12:59.281176	f	\N	\N
be429c65-3db5-4752-a1d4-5df3be96e442	Printmaking Lessons	\N	\N	printmaking-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:01.141571	f	\N	\N
dd0cdb40-67b7-4f9f-8550-3895db8f1de0	Quilting Lessons	\N	\N	quilting-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:01.350148	f	\N	\N
59d8941c-3482-4e0d-b71a-4530096e59dd	Sculpting Lessons	\N	\N	sculpting-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:01.552435	f	\N	\N
9391aa61-ffe5-4c60-872f-b30f71b276ac	Sewing Classes	\N	\N	sewing-classes	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:09.199767	f	\N	\N
d375933a-e630-48d7-b458-4859753fecf8	Silkscreening Lessons	\N	\N	silkscreening-lessons	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:09.444289	f	\N	\N
3638461e-7ccb-49ad-a4b3-db76248e6f58	Welding Instruction	\N	\N	welding-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:09.657482	f	\N	\N
f8b8db6c-e9b4-4c3b-8902-9a20aabf49a1	Woodworking Instruction	\N	\N	woodworking-instruction	3f390dd1-1dcb-4647-996e-8b62d51dc3c6	1	0	t	2025-08-29 12:13:09.903022	f	\N	\N
4ad58044-0d85-49ee-a447-7df27cb73893	Auditing Services	\N	\N	auditing-services	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:10.138393	f	\N	\N
2738ff28-ca1f-48c9-ad48-2ed18a038542	Branded Merchandise	\N	\N	branded-merchandise	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:10.46541	f	\N	\N
d2b0190e-bd65-47fe-9d92-a5f30a3638a7	Data Analytics	\N	\N	data-analytics	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:10.683	f	\N	\N
a62a5a46-2094-4e61-ad46-60d7356d4532	Debt Recovery & Collection	\N	\N	debt-recovery-collection	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:11.140674	f	\N	\N
7d9b4374-7aef-4b5d-9c98-29febaad7b45	Machine Learning & AI Experts	\N	\N	machine-learning-ai-experts	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:11.354672	f	\N	\N
d37aa96c-f9ff-4e11-abea-79b690867b34	Payroll Services	\N	\N	payroll-services	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:11.614446	f	\N	\N
f5fb6d1e-6de0-4f4f-afbf-bc5d8d2186dd	Recovery and Repossession Services	\N	\N	recovery-repossession-services	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:12.222356	f	\N	\N
092bdef7-08a3-4bf7-ba84-318959debce8	Statistical Analysis	\N	\N	statistical-analysis	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:12.984991	f	\N	\N
046b9796-5935-4152-bac5-fe4b79d6b30d	Tax Preparation	\N	\N	tax-preparation	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:13.922638	f	\N	\N
d7bd0d69-8b2a-45f1-9a24-47ace5933bbb	Tax Resolution	\N	\N	tax-resolution	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:14.846454	f	\N	\N
421d8c11-5cc4-4ead-9bee-33efc1637468	Telephone System Services	\N	\N	telephone-system-services	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:15.892871	f	\N	\N
9bbcaef7-df0f-4a96-b6bb-8bc6a23d76d8	Vehicle Tracking	\N	\N	vehicle-tracking	79cf6622-f540-48e5-ac97-b12b9aa231bc	1	0	t	2025-08-29 12:13:16.782041	f	\N	\N
3396dca7-a24e-45f8-ab41-2ec6db2e5ac6	Background Screening	\N	\N	background-screening	0297c881-9862-4dac-bb56-1f7e08e83bf8	1	0	t	2025-08-29 12:13:53.757111	f	\N	\N
94b3adcb-5782-4d01-8bc4-6ae2989f1c66	HR and Payroll Services	\N	\N	hr-payroll-services	0297c881-9862-4dac-bb56-1f7e08e83bf8	1	0	t	2025-08-29 12:13:55.101163	f	\N	\N
ec2f5d02-e474-49e3-976e-09ebcc5da42d	Occupational Health & Safety	\N	\N	occupational-health-safety	0297c881-9862-4dac-bb56-1f7e08e83bf8	1	0	t	2025-08-29 12:13:56.467159	f	\N	\N
4dbef70d-8460-4c7a-a764-46834cace4c0	Recruitment Services	\N	\N	recruitment-services	0297c881-9862-4dac-bb56-1f7e08e83bf8	1	0	t	2025-08-29 12:13:57.246071	f	\N	\N
5bb9c18d-1384-4cb3-bf41-3e5ee49b18d9	Badminton Lessons	\N	\N	badminton-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:13:59.186625	f	\N	\N
79fbe2b0-d051-48a5-b52a-66aeb2f2b65e	Baseball Lessons	\N	\N	baseball-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:13:59.975694	f	\N	\N
1c7653e4-33ec-46b3-9ca1-d3ebbf085a3b	Basketball Lessons	\N	\N	basketball-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:00.762365	f	\N	\N
d4bd0475-c55a-43a9-bed0-1fc26e5910b6	Boxing Coaches	\N	\N	boxing-coaches	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:01.610036	f	\N	\N
0e9e3553-5f3b-4870-9596-006b19ccc241	Capoeira Training	\N	\N	capoeira-training	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:02.605798	f	\N	\N
8a7d12cc-a196-4749-8797-db298e701865	Climbing Lessons	\N	\N	climbing-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:03.396224	f	\N	\N
8c441689-6080-4bef-adad-dcd65556cc85	Cross Fit Training	\N	\N	cross-fit-training	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:04.276521	f	\N	\N
fff7aa74-05ed-4b5a-b499-a2fdc9fc3c1c	Cycling Training	\N	\N	cycling-training	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:05.286095	f	\N	\N
1127d6a5-d934-4389-9057-5a14f5d9b18a	Fencing Lessons	\N	\N	fencing-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:06.135274	f	\N	\N
b02d9b8e-ce87-45a9-936b-7e67ec62c4df	Football Coaching	\N	\N	football-coaching	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:07.037268	f	\N	\N
bc095d25-077e-45eb-8fa5-ef603766c0dd	Golf Lessons	\N	\N	golf-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:07.943446	f	\N	\N
bdb7328f-a27d-4b37-ba5c-a5c82d9d84f3	Gymnastics Classes	\N	\N	gymnastics-classes	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:08.824572	f	\N	\N
afbac672-68cf-4d36-a91e-1f7502a35243	Horse Riding Lessons	\N	\N	horse-riding-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:09.71987	f	\N	\N
883fb6d9-3d46-429a-8c40-cacb047ad0ba	Ice Skating Lessons	\N	\N	ice-skating-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:10.650199	f	\N	\N
82276a0f-8720-41dc-bece-06de8c09cfbc	Kayaking Lessons	\N	\N	kayaking-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:12.124706	f	\N	\N
a02a8581-a94b-4853-8e3f-43b4e1d34e92	Martial Arts Classes	\N	\N	martial-arts-classes	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:21.199318	f	\N	\N
fe96576e-681a-4ba0-9b5f-b4cafaff7f95	Pilates Classes	\N	\N	pilates-classes	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:22.828742	f	\N	\N
3ad9228e-c293-4a36-9851-be202ce8ccef	Swimming Lessons	\N	\N	swimming-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:23.707073	f	\N	\N
3979082c-eaa9-4082-bd49-23d489701ec5	Tennis Lessons	\N	\N	tennis-lessons	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:24.499455	f	\N	\N
bcec1d97-9e30-42f1-a3c6-21111f10ba2e	Yoga Classes	\N	\N	yoga-classes	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:25.304191	f	\N	\N
0c1838b4-547d-47f1-aef5-fccdb0f6eb84	Zumba Classes	\N	\N	zumba-classes	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:26.248556	f	\N	\N
6a9f0f46-cbb8-4464-b243-5914f8a805ae	Balloon Twisters & Entertainers	\N	\N	balloon-twisters-entertainers	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:28.158072	f	\N	\N
d3ea4ccf-d57c-4f28-aa29-431f5adab96b	Bouncy Castle Hire	\N	\N	bouncy-castle-hire	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:29.227141	f	\N	\N
399e1344-75ed-4d5a-a4dd-74b255daadba	Clown Entertainment	\N	\N	clown-entertainment	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:30.148667	f	\N	\N
9df2faae-dd1c-4f6d-b361-a19db255a5af	Face Painting	\N	\N	face-painting	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:31.032713	f	\N	\N
166003c4-38f4-48a5-9855-b2bb59966792	Magician	\N	\N	magician	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:31.967588	f	\N	\N
b15d988c-8c20-416a-af2c-581a9f498ef5	Puppet Show Entertainment	\N	\N	puppet-show-entertainment	4d9ca02c-8e43-401f-8e89-64addebf4c9a	1	0	t	2025-08-29 12:14:33.256648	f	\N	\N
13e7c6f2-9544-419c-ac9e-0357ed84c762	Banister & Railing Installation	\N	\N	banister-railing-installation	b8643cb2-06b7-4b19-9335-d8868dac1731	1	0	t	2025-08-29 12:14:34.824653	f	\N	\N
f15cd2ee-31bd-42fa-9863-d93979454e62	Bespoke Doors	\N	\N	bespoke-doors	b8643cb2-06b7-4b19-9335-d8868dac1731	1	0	t	2025-08-29 12:14:35.702107	f	\N	\N
380119e7-5107-474d-85be-3412d91428ee	Bespoke Furniture Design & Build	\N	\N	bespoke-furniture-design-build	b8643cb2-06b7-4b19-9335-d8868dac1731	1	0	t	2025-08-29 12:14:36.784397	f	\N	\N
9f687a4f-e468-47ed-a3d2-c3c397e2b600	Cabinetry	\N	\N	cabinetry	b8643cb2-06b7-4b19-9335-d8868dac1731	1	0	t	2025-08-29 12:14:37.777568	f	\N	\N
ccc5eafe-e80d-4889-82ff-b8b1369e840f	Bankruptcy Lawyer	\N	\N	bankruptcy-lawyer	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:41.457953	f	\N	\N
4c60a1eb-dd6a-4634-80d9-7249539e1334	Civil Lawyer	\N	\N	civil-lawyer	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:52.509316	f	\N	\N
cccd6f04-0a67-4bb8-afbe-527954db692a	Commercial Legal Services	\N	\N	commercial-legal-services	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:52.917154	f	\N	\N
11d41185-92a9-430d-9896-ae6c73bf4eed	Criminal Defense Lawyer	\N	\N	criminal-defense-lawyer	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:53.137931	f	\N	\N
b6acb2f3-2023-44c0-8103-e0d39c18f3e6	Divorce Lawyers	\N	\N	divorce-lawyers	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:53.35674	f	\N	\N
76d930c7-722b-4aa7-beb1-dfd64d8f7f67	Employment Law Specialists	\N	\N	employment-law-specialists-legal	510f174e-30cd-4c9d-9bab-b922d755ec2d	1	0	t	2025-08-29 12:14:53.942418	f	\N	\N
9f815c7d-ead1-4ed0-9ca7-e5d0f5f20693	Bricklayer & Stonemason	Masonry and stonework services	\N	bricklayer-stonemason	\N	1	0	t	2025-08-29 12:23:38.271687	f	\N	\N
b126d208-b228-49bf-926d-cd52c52d68bd	Food Services	Catering and food-related services	\N	food-services	\N	1	0	t	2025-08-29 12:23:39.289068	f	\N	\N
37341dd8-f56c-4e46-bf40-e6849df44ace	Bathrooms	Bathroom installation and repair services	\N	bathrooms	\N	1	0	t	2025-08-29 12:23:40.042672	f	\N	\N
2b03f382-d2f2-456f-a1df-e673448cc5bb	Design Services	Interior and exterior design services	\N	design-services	\N	1	0	t	2025-08-29 12:23:40.892323	f	\N	\N
cba112c6-0738-421e-a34a-26e707c6fc2b	Flooring	Flooring installation and repair services	\N	flooring	\N	1	0	t	2025-08-29 12:23:41.591457	f	\N	\N
9151f06d-4e99-41e3-aa67-eaa7046c42c8	Handyman Services	General maintenance and repair services	\N	handyman-services	\N	1	0	t	2025-08-29 12:23:42.356513	f	\N	\N
f2babba2-f8e4-49bf-867c-f0204fda46ed	Cleaners and Cleaning Services	Professional cleaning services	\N	cleaners-cleaning-services	\N	1	0	t	2025-08-29 12:23:47.995616	f	\N	\N
e5797a6f-fa3f-4f65-aba4-d2696bd9a525	Weddings	Wedding planning and services	\N	weddings	\N	1	0	t	2025-08-29 12:23:48.761706	f	\N	\N
177a6b39-59f2-4613-acba-ac3830f3a95a	Financial Planning	Financial advisory and planning services	\N	financial-planning	\N	1	0	t	2025-08-29 12:23:49.646903	f	\N	\N
b5167bc8-08e2-4851-8073-ff2a93317f16	Office and Business Services	Business support and office services	\N	office-business-services	\N	1	0	t	2025-08-29 12:23:50.537071	f	\N	\N
c946a551-7ae1-4319-9891-77da4daaca0c	Insurance Services	Insurance and risk management services	\N	insurance-services	\N	1	0	t	2025-08-29 12:23:51.286801	f	\N	\N
7b24065f-6e8c-490d-be88-6fce4ed2dca5	Telecommunication Services	Communications and networking services	\N	telecommunication-services	\N	1	0	t	2025-08-29 12:23:52.086574	f	\N	\N
aad46445-a117-4283-ac40-c21489c9bdff	Branding	Brand design and marketing services	\N	branding	\N	1	0	t	2025-08-29 12:23:52.967389	f	\N	\N
42b82184-5aca-4132-91c6-20b9f9b58204	Removals & Property Management	Moving and property services	\N	removals-property-management	\N	1	0	t	2025-08-29 12:23:53.961518	f	\N	\N
a850889d-f2cf-445e-87aa-2a15fce56598	Kitchens	Kitchen design and installation services	\N	kitchens	\N	1	0	t	2025-08-29 12:23:54.760463	f	\N	\N
568f44c1-e8c9-40dc-b0e1-1055a4105f9d	Barbecue Installation	\N	\N	barbecue-installation	9f815c7d-ead1-4ed0-9ca7-e5d0f5f20693	1	0	t	2025-08-29 12:24:03.423803	f	\N	\N
f626ccb8-8913-43ea-842b-58cf11219544	Brick Wall Construction	\N	\N	brick-wall-construction	9f815c7d-ead1-4ed0-9ca7-e5d0f5f20693	1	0	t	2025-08-29 12:24:04.328827	f	\N	\N
e2e4c35e-8bb4-485d-b0d4-2801357fa173	General Bricklaying	\N	\N	general-bricklaying	9f815c7d-ead1-4ed0-9ca7-e5d0f5f20693	1	0	t	2025-08-29 12:24:05.389228	f	\N	\N
e23c2664-21d0-426f-b39d-13f5521ab69f	Wedding Cakes	\N	\N	wedding-cakes	b126d208-b228-49bf-926d-cd52c52d68bd	1	0	t	2025-08-29 12:24:08.027973	f	\N	\N
bf009304-ccf2-4f0b-b29b-fef38724d630	Personal Chef Services	\N	\N	personal-chef-services	b126d208-b228-49bf-926d-cd52c52d68bd	1	0	t	2025-08-29 12:24:09.053901	f	\N	\N
999838f8-ced3-4d24-905f-69d790e9bf8e	Carpet Cleaning	\N	\N	carpet-cleaning	f2babba2-f8e4-49bf-867c-f0204fda46ed	1	0	t	2025-08-29 12:24:11.706659	f	\N	\N
af2f3125-1d7d-4df1-8951-84d67fb666eb	Window Cleaners	\N	\N	window-cleaners	f2babba2-f8e4-49bf-867c-f0204fda46ed	1	0	t	2025-08-29 12:24:12.574708	f	\N	\N
e5d06bf3-b9b0-4960-92ef-93c00f9ed6b3	Wedding Catering	\N	\N	wedding-catering	e5797a6f-fa3f-4f65-aba4-d2696bd9a525	1	0	t	2025-08-29 12:24:16.213174	f	\N	\N
d6ff387e-3c67-4682-a17d-54cb8e9529b3	Kitchen Installation & Remodelling	\N	\N	kitchen-installation-remodelling	a850889d-f2cf-445e-87aa-2a15fce56598	1	0	t	2025-08-29 12:24:18.273714	f	\N	\N
ae2efe89-e83f-46e4-bc4f-ce3751e8b515	Data Entry	\N	\N	data-entry	b5167bc8-08e2-4851-8073-ff2a93317f16	1	0	t	2025-08-29 12:24:20.886332	f	\N	\N
93af4dd9-dbe3-43d7-87d2-9409935e9fed	Virtual Personal Assistant	\N	\N	virtual-personal-assistant	b5167bc8-08e2-4851-8073-ff2a93317f16	1	0	t	2025-08-29 12:24:21.836549	f	\N	\N
29079924-3c9e-4707-9d6a-1e3bdccf6d66	Business Stationery Design	\N	\N	business-stationery-design	aad46445-a117-4283-ac40-c21489c9bdff	1	0	t	2025-08-29 12:24:23.639259	f	\N	\N
6c09220b-1dd8-4c5a-b691-25522b98daa0	Man & Van Services	\N	\N	man-van-services	42b82184-5aca-4132-91c6-20b9f9b58204	1	0	t	2025-08-29 12:24:24.530934	f	\N	\N
cea93563-3f01-4d41-aa70-dbfab983a187	Bathroom Design & Planning	\N	\N	bathroom-design-planning	37341dd8-f56c-4e46-bf40-e6849df44ace	1	0	t	2025-08-29 12:24:34.6778	f	\N	\N
5c778861-3d6a-418d-93c5-ad91f70024f7	Shower Installation	\N	\N	shower-installation	37341dd8-f56c-4e46-bf40-e6849df44ace	1	0	t	2025-08-29 12:24:35.335614	f	\N	\N
36aaf0b1-c62e-4013-b649-a0ebcafc9ad5	Residential Interior Designers	\N	\N	residential-interior-designers	2b03f382-d2f2-456f-a1df-e673448cc5bb	1	0	t	2025-08-29 12:24:38.297263	f	\N	\N
8db03e76-3a43-4bbd-8eab-813abf5e3cf8	Hardwood Floor Installation	\N	\N	hardwood-floor-installation	cba112c6-0738-421e-a34a-26e707c6fc2b	1	0	t	2025-08-29 12:24:40.231086	f	\N	\N
6047ef70-7321-4fc3-ae05-13210b806689	Laminate Floor Installation	\N	\N	laminate-floor-installation	cba112c6-0738-421e-a34a-26e707c6fc2b	1	0	t	2025-08-29 12:24:41.33267	f	\N	\N
343a3598-f403-454d-aef1-ef78b3672d52	Furniture & Flat Pack Assembly	\N	\N	furniture-flat-pack-assembly	9151f06d-4e99-41e3-aa67-eaa7046c42c8	1	0	t	2025-08-29 12:24:44.028177	f	\N	\N
67154e79-7c5f-43a5-ae71-a98c60d0784e	Painting & Decoration - Interior	\N	\N	painting-decoration-interior	9151f06d-4e99-41e3-aa67-eaa7046c42c8	1	0	t	2025-08-29 12:24:45.641211	f	\N	\N
0c77d161-0c0f-4f30-bbdb-aff883f370d5	Health Insurance	\N	\N	health-insurance	c946a551-7ae1-4319-9891-77da4daaca0c	1	0	t	2025-08-29 12:24:46.819956	f	\N	\N
044dc7bc-2fcb-4da0-92a1-37cd4ce769aa	Property Insurance	\N	\N	property-insurance	c946a551-7ae1-4319-9891-77da4daaca0c	1	0	t	2025-08-29 12:24:48.474554	f	\N	\N
ce5135ec-f234-4d5d-a34c-319bd70e40aa	Internet Service Provider	\N	\N	internet-service-provider	7b24065f-6e8c-490d-be88-6fce4ed2dca5	1	0	t	2025-08-29 12:24:50.48663	f	\N	\N
bfa63212-c543-4fbd-9daa-020aee87d533	Office Phone Systems	\N	\N	office-phone-systems	7b24065f-6e8c-490d-be88-6fce4ed2dca5	1	0	t	2025-08-29 12:24:51.923308	f	\N	\N
ebc0f03f-e81c-45b4-938f-1a9038454912	Real Estate Services	\N	\N	real-estate-services	42b82184-5aca-4132-91c6-20b9f9b58204	1	0	t	2025-08-29 12:24:54.234205	f	\N	\N
2d75dd53-fb6e-442c-bbb1-e77b53788f77	Business Financial Planning	\N	\N	business-financial-planning	177a6b39-59f2-4613-acba-ac3830f3a95a	1	0	t	2025-08-29 12:24:55.598657	f	\N	\N
13eaf40c-399e-4fbd-938b-d9696b823f1e	Venture Capital	\N	\N	venture-capital	177a6b39-59f2-4613-acba-ac3830f3a95a	1	0	t	2025-08-29 12:24:56.030051	f	\N	\N
c6c22c4b-3fd4-40d1-bacd-0374168ab3cb	Valuations	\N	\N	valuations	177a6b39-59f2-4613-acba-ac3830f3a95a	1	0	t	2025-08-29 12:24:56.866669	f	\N	\N
d3008ef1-4219-4b47-956b-937354a13895	Wedding Photography	Wedding photography services	\N	wedding-photography	925e67a5-bca0-4de6-80b3-972dc8813e38	1	26	t	2025-08-29 09:08:46.316969	t	\N	\N
c71c576f-6a80-40a2-9317-beed2e4eb639	Photography Services	Professional photography services for all occasions and purposes	\N	photography-services	\N	1	0	t	2025-08-29 12:01:15.132307	t	\N	\N
08b64b0b-c6a5-469f-9e58-4fdc27813e03	Personal Trainers	\N	\N	personal-trainers	85c92d62-b195-4e67-8c2a-babdc269303a	1	0	t	2025-08-29 12:14:22.016632	t	\N	\N
19e6d744-3c35-40db-b9d9-f6a69b1b64aa	General Carpentry	\N	\N	general-carpentry	b8643cb2-06b7-4b19-9335-d8868dac1731	1	0	t	2025-08-29 12:14:39.642256	t	\N	\N
138ef65d-495c-4dbb-ba36-db695570d402	Catering	\N	\N	catering	b126d208-b228-49bf-926d-cd52c52d68bd	1	0	t	2025-08-29 12:24:07.152672	t	\N	\N
f553f8aa-d668-45b6-8f04-7fd16206d311	House Cleaning	\N	\N	house-cleaning	f2babba2-f8e4-49bf-867c-f0204fda46ed	1	0	t	2025-08-29 12:24:10.774229	t	\N	\N
e6d8d8e5-ef39-4a37-9bb5-9d61c6dddfe3	Kitchen Design & Planning	\N	\N	kitchen-design-planning	a850889d-f2cf-445e-87aa-2a15fce56598	1	0	t	2025-08-29 12:24:17.196475	t	\N	\N
e491a974-7551-403c-92e5-0ed254442b80	Business Consulting	\N	\N	business-consulting	b5167bc8-08e2-4851-8073-ff2a93317f16	1	0	t	2025-08-29 12:24:19.932786	t	\N	\N
41e9d29b-dbe4-434e-9137-0665b1d7e918	Interior Lighting Designer	\N	\N	interior-lighting-designer	2b03f382-d2f2-456f-a1df-e673448cc5bb	1	0	t	2025-08-29 12:24:37.278407	t	\N	\N
1f358894-ac64-471b-ad42-b2e2a452a110	Handyman	\N	\N	handyman	9151f06d-4e99-41e3-aa67-eaa7046c42c8	1	0	t	2025-08-29 12:24:42.977649	t	\N	\N
9492744d-fc3d-4559-819b-7b39d0d137d6	Life Insurance	\N	\N	life-insurance	c946a551-7ae1-4319-9891-77da4daaca0c	1	0	t	2025-08-29 12:24:47.619621	t	\N	\N
d1e50e98-dc6c-4e96-871d-e2df5e90fd9a	Property Management	\N	\N	property-management	42b82184-5aca-4132-91c6-20b9f9b58204	1	0	t	2025-08-29 12:24:53.758476	t	\N	\N
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: neondb_owner
--

COPY public.users (id, email, password, first_name, last_name, user_type, created_at) FROM stdin;
\.


--
-- Name: business_categories business_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_categories
    ADD CONSTRAINT business_categories_pkey PRIMARY KEY (id);


--
-- Name: business_contacts business_contacts_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_contacts
    ADD CONSTRAINT business_contacts_pkey PRIMARY KEY (id);


--
-- Name: businesses businesses_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.businesses
    ADD CONSTRAINT businesses_pkey PRIMARY KEY (id);


--
-- Name: cities cities_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.cities
    ADD CONSTRAINT cities_pkey PRIMARY KEY (id);


--
-- Name: cities cities_slug_unique; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.cities
    ADD CONSTRAINT cities_slug_unique UNIQUE (slug);


--
-- Name: countries countries_code_unique; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.countries
    ADD CONSTRAINT countries_code_unique UNIQUE (code);


--
-- Name: countries countries_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.countries
    ADD CONSTRAINT countries_pkey PRIMARY KEY (id);


--
-- Name: leads leads_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.leads
    ADD CONSTRAINT leads_pkey PRIMARY KEY (id);


--
-- Name: localities localities_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.localities
    ADD CONSTRAINT localities_pkey PRIMARY KEY (id);


--
-- Name: localities localities_slug_unique; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.localities
    ADD CONSTRAINT localities_slug_unique UNIQUE (slug);


--
-- Name: professionals professionals_email_key; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.professionals
    ADD CONSTRAINT professionals_email_key UNIQUE (email);


--
-- Name: professionals professionals_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.professionals
    ADD CONSTRAINT professionals_pkey PRIMARY KEY (id);


--
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (id);


--
-- Name: service_categories service_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_pkey PRIMARY KEY (id);


--
-- Name: service_categories service_categories_slug_unique; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_slug_unique UNIQUE (slug);


--
-- Name: users users_email_unique; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_unique UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: business_categories business_categories_business_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_categories
    ADD CONSTRAINT business_categories_business_id_fkey FOREIGN KEY (business_id) REFERENCES public.businesses(id);


--
-- Name: business_categories business_categories_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_categories
    ADD CONSTRAINT business_categories_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.service_categories(id);


--
-- Name: business_contacts business_contacts_business_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_contacts
    ADD CONSTRAINT business_contacts_business_id_fkey FOREIGN KEY (business_id) REFERENCES public.businesses(id);


--
-- Name: business_contacts business_contacts_city_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_contacts
    ADD CONSTRAINT business_contacts_city_id_fkey FOREIGN KEY (city_id) REFERENCES public.cities(id);


--
-- Name: business_contacts business_contacts_locality_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.business_contacts
    ADD CONSTRAINT business_contacts_locality_id_fkey FOREIGN KEY (locality_id) REFERENCES public.localities(id);


--
-- Name: cities cities_country_id_countries_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.cities
    ADD CONSTRAINT cities_country_id_countries_id_fk FOREIGN KEY (country_id) REFERENCES public.countries(id);


--
-- Name: leads leads_category_id_service_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.leads
    ADD CONSTRAINT leads_category_id_service_categories_id_fk FOREIGN KEY (category_id) REFERENCES public.service_categories(id);


--
-- Name: localities localities_city_id_cities_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.localities
    ADD CONSTRAINT localities_city_id_cities_id_fk FOREIGN KEY (city_id) REFERENCES public.cities(id);


--
-- Name: reviews reviews_country_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_country_id_fkey FOREIGN KEY (country_id) REFERENCES public.countries(id);


--
-- Name: service_categories service_categories_parent_id_service_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: neondb_owner
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_parent_id_service_categories_id_fk FOREIGN KEY (parent_id) REFERENCES public.service_categories(id);


--
-- Name: DEFAULT PRIVILEGES FOR SEQUENCES; Type: DEFAULT ACL; Schema: public; Owner: cloud_admin
--

ALTER DEFAULT PRIVILEGES FOR ROLE cloud_admin IN SCHEMA public GRANT ALL ON SEQUENCES TO neon_superuser WITH GRANT OPTION;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: public; Owner: cloud_admin
--

ALTER DEFAULT PRIVILEGES FOR ROLE cloud_admin IN SCHEMA public GRANT ALL ON TABLES TO neon_superuser WITH GRANT OPTION;


--
-- PostgreSQL database dump complete
--

