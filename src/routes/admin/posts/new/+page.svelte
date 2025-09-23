<script lang="ts">
  import { enhance } from "$app/forms";
  import { goto } from "$app/navigation";
  import { Input } from "$lib/components/ui/input/index.js";
  import * as Select from "$lib/components/ui/select/index.js";
  import { Textarea } from "$lib/components/ui/textarea/index.js";

  export let form, data;

   // Initialize status from data
  let status = form?.status;
  
  // Function to handle status change
  function handleStatusChange(event: CustomEvent<string>) {
    const newValue = event.detail.value;
    status = newValue;
    form.status = newValue;
  }
</script>

<div class="px-4 py-6 sm:px-0">
  <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-semibold text-gray-900">Create New Post</h1>
      <p class="mt-1 text-sm text-gray-500">
        Write and publish a new blog post
      </p>
    </div>

    <form method="POST" use:enhance class="space-y-6">
      {#if form?.error}
        <div
          class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded"
        >
          {form.error}
        </div>
      {/if}

      <div>
        <label for="title" class="block text-sm font-medium text-gray-700">
          Title
        </label>
        <div class="mt-1">
          <Input
            type="text"
            name="title"
            id="title"
            required
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
            placeholder="Enter post title"
            value={form?.title || ""}
          />
        </div>
      </div>

      <div>
        <label for="status" class="block text-sm font-medium text-gray-700">
          Status
        </label>
        <div class="mt-1">
          <Select.Root
            bind:value={status}
            name="status"
            id="status"
            on:change={handleStatusChange}
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
          >
            <Select.Trigger class="w-[180px]">
              <Select.Value placeholder="Select status" />
            </Select.Trigger>
            <Select.Content>
              <Select.Item value="DRAFT">Draft</Select.Item>
              <Select.Item value="PUBLISHED">Published</Select.Item>
            </Select.Content>
          </Select.Root>
        </div>
      </div>

      <div>
        <label for="content" class="block text-sm font-medium text-gray-700">
          Content
        </label>
        <div class="mt-1">
          <Textarea
            name="content"
            id="content"
            rows={10}
            required
            class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
            placeholder="Write your post content here..."
            >{form?.content || ""}</Textarea
          >
        </div>
        <p class="mt-2 text-sm text-gray-500">
          You can use HTML tags for formatting. For rich text editing, save this
          post first and then edit it.
        </p>
      </div>

      <div class="flex justify-end space-x-3">
        <a
          href="/admin/posts"
          class="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancel
        </a>
        <button
          type="submit"
          class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Create Post
        </button>
      </div>
    </form>
  </div>
</div>
